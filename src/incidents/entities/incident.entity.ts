import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { System } from '../../systems/entities/system.entity';

@Entity()
export class Incident {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string; // Наприклад: "Висока затримка мережі"

    @Column()
    description: string; // Деталі: "Інженери вже працюють..."

    @Column()
    status: string; // "investigating", "resolved"

    @CreateDateColumn()
    createdAt: Date; // Автоматично запише час створення

    // --- НОВЕ: Зв'язок назад до Системи ---
    @ManyToOne(() => System, (system) => system.incidents, { onDelete: 'CASCADE' })
    system: System;
}