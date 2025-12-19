import { Injectable } from '@nestjs/common';
import { CreateSystemDto } from './dto/create-system.dto';
import { UpdateSystemDto } from './dto/update-system.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { System } from './entities/system.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SystemsService {
  constructor(
      @InjectRepository(System)
      private systemsRepository: Repository<System>,
  ) {}

  create(createSystemDto: CreateSystemDto) {
    return this.systemsRepository.save(createSystemDto);
  }

  findAll() {
    return this.systemsRepository.find();
  }

  findOne(id: number) {
    return this.systemsRepository.findOneBy({ id });
  }

  update(id: number, updateSystemDto: UpdateSystemDto) {
    return this.systemsRepository.update(id, updateSystemDto);
  }

  remove(id: number) {
    return this.systemsRepository.delete(id);
  }
}