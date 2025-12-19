import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SystemsService } from './systems.service';
import { CreateSystemDto } from './dto/create-system.dto';
import { UpdateSystemDto } from './dto/update-system.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger'; // <--- Імпорт

@ApiTags('Systems (Сервіси)') // <--- Гарна назва групи
@Controller('systems')
export class SystemsController {
  constructor(private readonly systemsService: SystemsService) {}

  @Post()
  @ApiOperation({ summary: 'Створити нову систему' })
  create(@Body() createSystemDto: CreateSystemDto) {
    return this.systemsService.create(createSystemDto);
  }

  @Get()
  @ApiOperation({ summary: 'Отримати список всіх систем' })
  findAll() {
    return this.systemsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Отримати одну систему за ID' })
  findOne(@Param('id') id: string) {
    return this.systemsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Оновити систему (наприклад, підняти статус назад)' })
  update(@Param('id') id: string, @Body() updateSystemDto: UpdateSystemDto) {
    return this.systemsService.update(+id, updateSystemDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Видалити систему' })
  remove(@Param('id') id: string) {
    return this.systemsService.remove(+id);
  }
}