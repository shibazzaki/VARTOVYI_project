import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Incident } from '../../incidents/entities/incident.entity'; // Може підсвітити червоним, поки не створимо Incident. Це ок.

@Entity()
export class System {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ nullable: true })
    description: string;

    @Column({ default: 'operational' })
    status: string;

    // --- НОВЕ: Зв'язок ---
    @OneToMany(() => Incident, (incident) => incident.system)
    incidents: Incident[];
}