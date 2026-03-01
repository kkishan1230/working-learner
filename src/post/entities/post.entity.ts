import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  heading: string;

  @Column({ nullable: true })
  subheading: string;

  @Column({ nullable: true })
  imageSource: string;

  @Column({ nullable: true })
  link: string;

  @Column('text')
  description: string;

  @Column('simple-array', { nullable: true })
  captions: string[];

  @Column('simple-array', { nullable: true })
  tags: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
