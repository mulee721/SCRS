import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SendMessageDto } from './dto/send-message.dto';
import { MailService } from '../auth/mail.service';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async sendMessage(
    sendMessageDto: SendMessageDto,
    clientIp: string,
  ): Promise<{ success: boolean; message: string }> {
    const { name, email, message, honeypot } = sendMessageDto;

    // Honeypot validation — if filled, ignore silently (return success)
    if (honeypot && honeypot.trim().length > 0) {
      this.logger.warn(`[Honeypot triggered] IP: ${clientIp}, Email: ${email}`);
      return { success: true, message: 'Message received' };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new BadRequestException('Invalid email address');
    }

    // Validate message length
    if (message.length < 10) {
      throw new BadRequestException(
        'Message must be at least 10 characters long',
      );
    }

    if (message.length > 5000) {
      throw new BadRequestException(
        'Message must not exceed 5000 characters',
      );
    }

    // Validate name
    if (!name || name.trim().length === 0) {
      throw new BadRequestException('Name is required');
    }

    if (name.length > 200) {
      throw new BadRequestException('Name must not exceed 200 characters');
    }

    try {
      // Send email to registrar
      const registrarEmail = this.configService.get<string>(
        'REGISTRAR_EMAIL',
        'registrar@scrs.edu',
      );

      await this.mailService.sendContactFormEmail({
        fromName: name,
        fromEmail: email,
        message,
        clientIp,
      }, registrarEmail);

      this.logger.log(`Contact form message received from ${email}`);

      return {
        success: true,
        message: "Message received. We'll get back to you soon.",
      };
    } catch (error) {
      this.logger.error(
        `Failed to send contact message: ${error instanceof Error ? error.message : String(error)}`,
        error instanceof Error ? error.stack : undefined,
      );
      throw new InternalServerErrorException(
        "Failed to send message. Please try again later.",
      );
    }
  }
}
