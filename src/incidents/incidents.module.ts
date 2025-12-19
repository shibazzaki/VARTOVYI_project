import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncidentsService } from './incidents.service';
import { IncidentsController } from './incidents.controller';
import { Incident } from './entities/incident.entity';
import { System } from '../systems/entities/system.entity'; //

@Module({
  imports: [TypeOrmModule.forFeature([Incident, System])],
  controllers: [IncidentsController],
  providers: [IncidentsService],
})
export class IncidentsModule {}