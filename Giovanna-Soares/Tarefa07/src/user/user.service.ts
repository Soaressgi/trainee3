import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class UserService {
  constructor(@Inject('SQLITE_DB') private readonly db: any) {}

  async create(dto: any) {
    const result = await this.db.run(
      'INSERT INTO users (nome, email) VALUES (?, ?)',
      [dto.nome, dto.email],
    );
    return { id: result.lastID, ...dto };
  }

  async findAll() {
    return await this.db.all('SELECT * FROM users');
  }

  async findOne(id: string) {
    return await this.db.get('SELECT * FROM users WHERE id = ?', [id]);
  }

  async update(id: string, dto: any) {
    await this.db.run(
      'UPDATE users SET nome = ?, email = ? WHERE id = ?',
      [dto.nome, dto.email, id],
    );
    return { id, ...dto };
  }

  async remove(id: string) {
    await this.db.run('DELETE FROM users WHERE id = ?', [id]);
    return { deleted: true };
  }
}