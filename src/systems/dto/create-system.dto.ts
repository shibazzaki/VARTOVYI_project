import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; // <--- Імпорт

export class CreateSystemDto {
    @ApiProperty({ example: 'Main Website', description: 'Назва сервісу' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Landing page for customers', required: false })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ example: 'operational', enum: ['operational', 'down', 'maintenance'] })
    @IsString()
    @IsEnum(['operational', 'down', 'maintenance'])
    status: string;
}