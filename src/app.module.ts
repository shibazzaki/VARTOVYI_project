import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SystemsModule } from './systems/systems.module'; // Переконайся, що шлях правильний
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IncidentsModule } from './incidents/incidents.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'vartovyi.db', // Так буде називатись файл бази
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Це автоматично створює таблиці
    }),
    SystemsModule,
    IncidentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}