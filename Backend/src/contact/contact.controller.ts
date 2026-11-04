import { Controller, Post, Body, UseGuards, Ip } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ContactService } from './contact.service';
import { SendMessageDto } from './dto/send-message.dto';
import { Public } from '../common/decorators/public.decorator';
import { PublicAuthGuard } from '../common/guards/public-auth.guard';

@ApiTags('Contact')
@Controller('contact')
@UseGuards(PublicAuthGuard)
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Public()
  @Post('send-message')
  @Throttle({ default: { limit: 3, ttl: 3600000 } }) // 3 messages per hour per IP
  @ApiOperation({ summary: 'Send a contact form message' })
  @ApiResponse({
    status: 200,
    description: 'Message sent successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean' },
        message: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async sendMessage(
    @Body() sendMessageDto: SendMessageDto,
    @Ip() clientIp: string,
  ) {
    return this.contactService.sendMessage(sendMessageDto, clientIp);
  }
}
