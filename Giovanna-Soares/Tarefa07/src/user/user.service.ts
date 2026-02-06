import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService { 
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // Tratamento no CREATE 
  async create(createUserDto: CreateUserDto) {
    try {
      const userExists = await this.userRepository.findOneBy({ 
        login: createUserDto.login 
      });

      if (userExists) {
        throw new ConflictException('Esse login já está em uso.');
      }

      const user = this.userRepository.create(createUserDto);
      return await this.userRepository.save(user);
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Erro ao salvar o usuário.');
    }
  }

  // Tratamento no FIND ALL 
  async findAll() {
    try {
      return await this.userRepository.find();
    } catch (error) {
      throw new InternalServerErrorException('Erro ao buscar a lista de usuários.');
    }
  }

  async findOne(id: string) {
    try {
      const user = await this.userRepository.findOneBy({ id });
      if (!user) {
        throw new NotFoundException(`Usuário com ID ${id} não encontrado.`);
      }
      return user;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar o usuário.');
    }
  }

  // Tratamento no UPDATE 
  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    try {
      this.userRepository.merge(user, updateUserDto);
      return await this.userRepository.save(user);
    } catch (error) {
      throw new InternalServerErrorException('Erro ao atualizar os dados do usuário.');
    }
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    
    try {
      return await this.userRepository.remove(user);
    } catch (error) {
      throw new InternalServerErrorException('Erro ao deletar o usuário.');
    }
  }
}