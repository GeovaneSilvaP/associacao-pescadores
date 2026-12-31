import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { EnderecoAssociado } from './endereco-associado.entity.js';
import { AtividadeAssociado } from './atividade-associado.entity.js';

import { Sexo } from '../enums/sexo.enum.js';
import { EstadoCivil } from '../enums/estado-civil.enum.js';
import { Alfabetizacao } from '../enums/alfabetizacao.enum.js';
import { TipoAssociado } from '../enums/tipo-associado.enum.js';
import { StatusAssociado } from '../enums/status-associado.enum.js';

@Entity('associados')
export class Associado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nome_completo', type: 'varchar', length: 150 })
  nomeCompleto: string;

  @Column({ type: 'varchar', length: 11, unique: true })
  cpf: string;

  @Column({ name: 'data_nascimento', type: 'date', nullable: true })
  dataNascimento: string | null;

  @Column({ type: 'enum', enum: Sexo, nullable: true })
  sexo: Sexo | null;

  @Column({ name: 'estado_civil', type: 'enum', enum: EstadoCivil })
  estadoCivil: EstadoCivil;

  @Column({ type: 'enum', enum: Alfabetizacao, nullable: true })
  alfabetizacao: Alfabetizacao | null;

  @Column({
    name: 'tipo_associado',
    type: 'enum',
    enum: TipoAssociado,
    nullable: true,
  })
  tipoAssociado: TipoAssociado | null;

  @Column({
    name: 'escolaridade',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  escolaridade: string | null;

  @Column({ name: 'etnia', type: 'varchar', length: 100, nullable: true })
  etnia: string | null;

  @Column({ name: 'profissao', type: 'varchar', length: 100, nullable: true })
  profissao: string | null;

  @Column({ name: 'nome_mae', type: 'varchar', length: 150 })
  nomeMae: string;

  @Column({
    name: 'nome_pai',
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  nomePai: string | null;

  @Column({ name: 'data_filiacao', type: 'date', nullable: true })
  dataFiliacao: string | null;

  @Column({ name: 'data_admissao', type: 'date', nullable: true })
  dataAdmissao: string | null;

  @Column({ name: 'data_aposentadoria', type: 'date', nullable: true })
  dataAposentadoria: string | null;

  @Column({ name: 'data_falecimento', type: 'date', nullable: true })
  dataFalecimento: string | null;

  @Column({ name: 'data_emissao', type: 'date', nullable: true })
  dataEmissao: string | null;

  @Column({ type: 'varchar', length: 30 })
  rg: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  cnh: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  passaporte: string | null;

  @Column({
    name: 'orgao_emissor',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  orgaoEmissor: string | null;

  @Column({
    name: 'pais_emissor',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  paisEmissor: string | null;

  @Column({
    name: 'primeiro_documento',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  primeiroDocumento: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  naturalidade: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  pis: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  nit: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  nis: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  pasep: string | null;

  @Column({
    name: 'titulo_eleitor',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  tituloEleitor: string | null;

  @Column({
    name: 'zona_eleitoral',
    type: 'varchar',
    length: 10,
    nullable: true,
  })
  zonaEleitoral: string | null;

  @Column({
    name: 'secao_eleitoral',
    type: 'varchar',
    length: 10,
    nullable: true,
  })
  secaoEleitoral: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  whatsapp: string | null;

  @Column({
    name: 'telefone_fixo',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  telefoneFixo: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email: string | null;

  @Column({
    type: 'enum',
    enum: StatusAssociado,
    default: StatusAssociado.ATIVO,
  })
  status: StatusAssociado;

  @OneToOne(() => EnderecoAssociado, (endereco) => endereco.associado, {
    cascade: ['insert', 'update'],
    nullable: false,
  })
  endereco: Relation<EnderecoAssociado>;

  @OneToOne(() => AtividadeAssociado, (atividade) => atividade.associado, {
    cascade: ['insert', 'update'],
  })
  atividade: Relation<AtividadeAssociado> | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
