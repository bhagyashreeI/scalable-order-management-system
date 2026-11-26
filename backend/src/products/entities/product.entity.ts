import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

 @Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({length:30})
    name:string;

    @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    })
    price: string;

    @Column({
        type: 'integer',
        default: 0,
    })
    stock: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
