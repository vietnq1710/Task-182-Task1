import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'ABC',
    description: 'Username of user',
  })
  username!: string;

  @ApiProperty({
    example: '123456',
    description: 'Password of user',
  })
  @IsNotEmpty()
  password!: string;

  @ApiProperty({
    example: 'abc@gmail.com',
    description: 'Email of user',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Nguyen Van A',
    description: 'Fullname of user',
  })
  fullname!: string;
}