import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTarefaDto {
  @IsString()
  @IsNotEmpty({ message: 'O título da tarefa é obrigatório' })
  titulo: string;

  @IsString()
  @IsOptional()
  descricao?: string;
}