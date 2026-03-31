import { Entity, PrimaryGeneratedColumn, Column, DeleteDateColumn } from 'typeorm';

@Entity()
export class Tarefa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column({ nullable: true })
  descricao: string;

  @Column({ default: false })
  concluida: boolean;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;
}