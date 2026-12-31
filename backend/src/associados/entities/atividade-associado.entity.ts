import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Associado } from './associado.entity.js';

import { GrupoAlvoPesca } from '../enums/grupo-alvo-pesca.enum.js';
import { AmbientePesca } from '../enums/ambiente-pesca.enum.js';
import { LocalPesca } from '../enums/local-pesca.enum.js';
import { CategoriaPesca } from '../enums/categoria-pesca.enum.js';
import { FormaAtuacao } from '../enums/forma-atuacao.enum.js';

@Entity('atividades_associados')
export class AtividadeAssociado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'grupo_alvo_pesca',
    type: 'enum',
    enum: GrupoAlvoPesca,
  })
  grupoAlvoPesca: GrupoAlvoPesca;

  @Column({
    name: 'ambiente_pesca',
    type: 'enum',
    enum: AmbientePesca,
    nullable: true,
  })
  ambientePesca: AmbientePesca | null;

  @Column({
    name: 'animais_produtor_rural',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  animaisProdutorRural: string | null;

  @Column({
    name: 'local_pesca',
    type: 'enum',
    enum: LocalPesca,
  })
  localPesca: LocalPesca;

  @Column({
    type: 'varchar',
    length: 2,
    nullable: true,
  })
  uf: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  municipio: string | null;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  local: string | null;

  @Column({
    name: 'nome_local',
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  nomeLocal: string | null;

  @Column({
    type: 'enum',
    enum: CategoriaPesca,
    nullable: true,
  })
  categoria: CategoriaPesca | null;

  @Column({
    name: 'forma_atuacao',
    type: 'enum',
    enum: FormaAtuacao,
    nullable: true,
  })
  formaAtuacao: FormaAtuacao | null;

  @OneToOne(() => Associado, (associado) => associado.atividade, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'associado_id' })
  associado: Relation<Associado>;
}
