import { IsString, IsEmail, MinLength, MaxLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendMessageDto {
  @ApiProperty({
    description: 'Sender name',
    example: 'Abebe Kebede',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  name!: string;

  @ApiProperty({
    description: 'Sender email address',
    example: 'abebe@example.com',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    description: 'Message content',
    example: 'I have a question about course registration...',
  })
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  message!: string;

  @ApiProperty({
    description: 'Honeypot field (bot trap — leave empty)',
    required: false,
    example: '',
  })
  @IsOptional()
  @IsString()
  honeypot?: string;
}
