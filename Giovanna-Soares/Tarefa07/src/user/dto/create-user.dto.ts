// src/user/dto/create-user.dto.ts
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  nome: string; // <--- Mudamos de 'name' para 'nome'

  @IsString()
  @IsNotEmpty()
  email: string; // <--- Mudamos de 'login' para 'email'
}