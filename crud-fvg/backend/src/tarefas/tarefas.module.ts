import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TarefasService } from './tarefas.service';
import { Tarefa } from '../tarefa.entity'; 
import { TarefasController } from './tarefas.controller';

@Module({
 imports: [TypeOrmModule.forFeature([Tarefa])],
  providers: [TarefasService],
  controllers: [TarefasController],
})
export class TarefasModule {}