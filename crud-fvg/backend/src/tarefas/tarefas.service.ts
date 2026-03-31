import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Tarefa } from '../tarefa.entity';

@Injectable()
export class TarefasService {
  
constructor(
    @InjectRepository(Tarefa)
    private tarefasRepository: Repository<Tarefa>,
  ) {}

  async findAll(): Promise<Tarefa[]> {
    return await this.tarefasRepository.find();
  }

   async findOne(id: number): Promise<Tarefa> {
    const tarefa = await this.tarefasRepository.findOne({ where: { id } });
    
    if (!tarefa) {
      throw new NotFoundException(`Nenhuma tarefa encontrada com o ID ${id}`);
    }
    return tarefa;
  }

  async create(tarefa: Partial<Tarefa>): Promise<Tarefa> {
    const novaTarefa = this.tarefasRepository.create(tarefa);
    
    return await this.tarefasRepository.save(novaTarefa);
  }

 async update(id: number, dadosAtualizados: Partial<Tarefa>): Promise<Tarefa> {
    const tarefaExistente = await this.findOne(id);
    
    const tarefaAtualizada = Object.assign(tarefaExistente, dadosAtualizados);
    
    return await this.tarefasRepository.save(tarefaAtualizada);
  }

  async remove(id: number): Promise<void> {
    const tarefa = await this.findOne(id);
    await this.tarefasRepository.softDelete(id);

  }
}