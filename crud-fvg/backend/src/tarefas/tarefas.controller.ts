import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { TarefasService } from './tarefas.service';
import { Tarefa } from '../tarefa.entity';
import { CreateTarefaDto } from './create-tarefa.dto';

@Controller('tarefas')
export class TarefasController {
  
  constructor(private readonly tarefasService: TarefasService) {}

  @Post()
  async create(@Body() createTarefaDto: CreateTarefaDto): Promise<Tarefa> {
    return this.tarefasService.create(createTarefaDto);
  }

  @Get()
  async findAll() {
    const lista = await this.tarefasService.findAll();
    return lista;
  }

 
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tarefasService.findOne(+id); 
  }

  @Put(':id')
  update(
    @Param('id') id: string,         
    @Body() tarefa: Partial<Tarefa>  
  ) {
    return this.tarefasService.update(+id, tarefa);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tarefasService.remove(+id);
  }
}