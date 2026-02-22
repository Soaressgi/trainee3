import { 
  Injectable, 
  NotFoundException, 
  ConflictException, 
  InternalServerErrorException 
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const newUser = this.usersRepository.create(createUserDto);

    try {
      return await this.usersRepository.save(newUser);
    } catch (error) {
      // O código '23505' é específico do PostgreSQL para duplicação de chave única (ex: e-mail)
      if (error.code === '23505') {
        throw new ConflictException('Este e-mail já está cadastrado.'); 
      }
      throw new InternalServerErrorException('Erro interno ao criar usuário.'); 
    }
  }

  async findAll(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    
    if (!user) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado.`); 
    }
    
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    
    this.usersRepository.merge(user, updateUserDto);
    
    try {
      return await this.usersRepository.save(user);
    } catch (error) {
      if (error.code === '23505') {
        throw new ConflictException('Este e-mail já está em uso por outra pessoa.'); 
      }
      throw new InternalServerErrorException('Erro ao atualizar usuário.'); 
    }
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    
    await this.usersRepository.remove(user);
  }
}