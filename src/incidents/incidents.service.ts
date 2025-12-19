import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentDto } from './dto/update-incident.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';
import { Repository } from 'typeorm';
import { System } from '../systems/entities/system.entity'; // Імпорт системи

@Injectable()
export class IncidentsService {
  constructor(
      @InjectRepository(Incident)
      private incidentsRepository: Repository<Incident>,

      // Впроваджуємо репозиторій систем, щоб могти їх змінювати
      @InjectRepository(System)
      private systemsRepository: Repository<System>,
  ) {}

  async create(createIncidentDto: CreateIncidentDto) {
    // 1. Створюємо та зберігаємо інцидент
    const newIncident = this.incidentsRepository.create({
      ...createIncidentDto,
      system: { id: createIncidentDto.systemId },
    });
    const savedIncident = await this.incidentsRepository.save(newIncident);

    // 2. АВТОМАТИЗАЦІЯ: Змінюємо статус системи на "down"
    await this.systemsRepository.update(createIncidentDto.systemId, {
      status: 'down'
    });

    return savedIncident;
  }

  // ... решта методів без змін ...
  findAll() {
    return this.incidentsRepository.find({
      relations: ['system'],
      order: { createdAt: 'DESC' }
    });
  }

  findOne(id: number) {
    return this.incidentsRepository.findOne({
      where: { id },
      relations: ['system'],
    });
  }

  update(id: number, updateIncidentDto: UpdateIncidentDto) {
    return this.incidentsRepository.update(id, updateIncidentDto);
  }

  remove(id: number) {
    return this.incidentsRepository.delete(id);
  }
}