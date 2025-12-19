import { Controller, Get, Render } from '@nestjs/common';
import { SystemsService } from './systems/systems.service';

@Controller()
export class AppController {
  constructor(private readonly systemsService: SystemsService) {} // Інжектимо сервіс

  @Get()
  @Render('index') // Рендеримо файл index.hbs
  async root() {
    const systemsRaw = await this.systemsService.findAll();

    // Додаємо трохи логіки для кольорів (мапимо дані)
    const systems = systemsRaw.map(sys => ({
      ...sys,
      isOperational: sys.status === 'operational', // Для простої перевірки в HBS
    }));

    return {
      systems,
      now: new Date().toLocaleString()
    };
  }
}