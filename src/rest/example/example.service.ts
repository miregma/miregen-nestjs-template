import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Example } from '../../entities/example.entity';

@Injectable()
export class ExampleService {
  constructor(
    @InjectRepository(Example)
    private exampleRepository: Repository<Example>,
  ) {}

  create(name: string, email: string) {
    const user = this.exampleRepository.create({ name, email });
    return this.exampleRepository.save(user);
  }

  findAll() {
    return this.exampleRepository.find();
  }

  findOne(id: string) {
    return this.exampleRepository.findOne({ where: { id } });
  }

  async update(id: string, name: string) {
    const user = await this.exampleRepository.findOne({ where: { id } });
    user.name = name;
    return this.exampleRepository.save(user);
  }

  async remove(id: string) {
    await this.exampleRepository.delete(id);
    return { deleted: true };
  }
}
