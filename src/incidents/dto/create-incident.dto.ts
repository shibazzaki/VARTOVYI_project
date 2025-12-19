import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIncidentDto {
    @ApiProperty({ example: 'Database Connection Timeout', description: 'Заголовок проблеми' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Error 500 on /login endpoint', description: 'Деталі' })
    @IsString()
    description: string;

    @ApiProperty({ example: 'investigating', enum: ['investigating', 'resolved'] })
    @IsString()
    status: string;

    @ApiProperty({ example: 1, description: 'ID системи, яка впала' })
    @IsInt()
    @Min(1)
    systemId: number;
}