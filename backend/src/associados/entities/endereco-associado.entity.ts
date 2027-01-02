import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Associado } from './associado.entity.js';

@Entity('enderecos_associados')
export class EnderecoAssociado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 8 })
  cep: string;

  @Column({ type: 'varchar', length: 150 })
  logradouro: string;

  @Column({ type: 'varchar', length: 20 })
  numero: string;

  @Column({ type: 'varchar', length: 100 })
  complemento: string;

  @Column({ type: 'varchar', length: 100 })
  bairro: string;

  @Column({ type: 'varchar', length: 100 })
  cidade: string;

  @Column({ type: 'varchar', length: 2 })
  estado: string;

  @Column({
    name: 'ponto_referencia',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  pontoReferencia: string | null;

  @OneToOne(() => Associado, (associado) => associado.endereco, {
  onDelete: 'CASCADE',
  nullable: false,
})
@JoinColumn({ name: 'associado_id' })
associado: Relation<Associado>;
}
