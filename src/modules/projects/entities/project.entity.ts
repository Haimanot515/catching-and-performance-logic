import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity()
@Index(['name'])       //  for filtering/search
@Index(['createdAt'])  //  for sorting
@Index(['ownerId'])    // for relations
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  ownerId: number;

  @CreateDateColumn()
  createdAt: Date;
}