import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TarefasModule } from './tarefas/tarefas.module';
import { ConfigModule } from '@nestjs/config';
import { Tarefa } from './tarefa.entity';

@Module({
  imports: [
    ConfigModule.forRoot(), 
    TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [Tarefa],
    synchronize: true,
  }), 
  TarefasModule],
})
export class AppModule {}
