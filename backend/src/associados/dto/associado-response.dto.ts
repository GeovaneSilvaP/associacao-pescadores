import { ApiProperty } from '@nestjs/swagger';

import { Sexo } from '../enums/sexo.enum.js';
import { EstadoCivil } from '../enums/estado-civil.enum.js';
import { Alfabetizacao } from '../enums/alfabetizacao.enum.js';
import { TipoAssociado } from '../enums/tipo-associado.enum.js';
import { StatusAssociado } from '../enums/status-associado.enum.js';

import { EnderecoAssociadoResponseDto } from './endereco-associado-response.dto.js';
import { AtividadeAssociadoResponseDto } from './atividade-associado-response.dto.js';

export class AssociadoResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'João da Silva' })
  nomeCompleto: string;

  @ApiProperty({ example: '52998224725' })
  cpf: string;

  @ApiProperty({ example: '1990-05-20', nullable: true })
  dataNascimento: string | null;

  @ApiProperty({ enum: Sexo, nullable: true, example: 'masculino' })
  sexo: Sexo | null;

  @ApiProperty({ enum: EstadoCivil, example: 'casado' })
  estadoCivil: EstadoCivil;

  @ApiProperty({
    enum: Alfabetizacao,
    nullable: true,
    example: 'completamente_alfabetizado',
  })
  alfabetizacao: Alfabetizacao | null;

  @ApiProperty({
    enum: TipoAssociado,
    nullable: true,
    example: 'pescador_artesanal',
  })
  tipoAssociado: TipoAssociado | null;

  @ApiProperty({ example: 'Ensino médio completo', nullable: true })
  escolaridade: string | null;

  @ApiProperty({ example: 'Parda', nullable: true })
  etnia: string | null;

  @ApiProperty({ example: 'Pescador artesanal', nullable: true })
  profissao: string | null;

  @ApiProperty({ example: 'Maria da Silva' })
  nomeMae: string;

  @ApiProperty({ example: 'José da Silva', nullable: true })
  nomePai: string | null;

  @ApiProperty({ example: '2026-01-15', nullable: true })
  dataFiliacao: string | null;

  @ApiProperty({ example: '2026-01-15', nullable: true })
  dataAdmissao: string | null;

  @ApiProperty({ example: '2026-01-15', nullable: true })
  dataAposentadoria: string | null;

  @ApiProperty({ example: null, nullable: true })
  dataFalecimento: string | null;

  @ApiProperty({ example: '2020-05-10', nullable: true })
  dataEmissao: string | null;

  @ApiProperty({ example: '1234567' })
  rg: string;

  @ApiProperty({ example: '12345678900', nullable: true })
  cnh: string | null;

  @ApiProperty({ example: 'AB123456', nullable: true })
  passaporte: string | null;

  @ApiProperty({ example: 'SSP', nullable: true })
  orgaoEmissor: string | null;

  @ApiProperty({ example: 'Brasil', nullable: true })
  paisEmissor: string | null;

  @ApiProperty({ example: 'RG', nullable: true })
  primeiroDocumento: string | null;

  @ApiProperty({ example: 'São Luís - MA', nullable: true })
  naturalidade: string | null;

  @ApiProperty({ example: '12345678901', nullable: true })
  pis: string | null;

  @ApiProperty({ example: '12345678901', nullable: true })
  nit: string | null;

  @ApiProperty({ example: '12345678901', nullable: true })
  nis: string | null;

  @ApiProperty({ example: '12345678901', nullable: true })
  pasep: string | null;

  @ApiProperty({ example: '123456789012', nullable: true })
  tituloEleitor: string | null;

  @ApiProperty({ example: '012', nullable: true })
  zonaEleitoral: string | null;

  @ApiProperty({ example: '0123', nullable: true })
  secaoEleitoral: string | null;

  @ApiProperty({ example: '98999999999', nullable: true })
  whatsapp: string | null;

  @ApiProperty({ example: '9833334444', nullable: true })
  telefoneFixo: string | null;

  @ApiProperty({ example: 'joao@example.com', nullable: true })
  email: string | null;

  @ApiProperty({ enum: StatusAssociado, example: 'ativo' })
  status: StatusAssociado;

  @ApiProperty({
    description: 'Endereço residencial do associado.',
    type: EnderecoAssociadoResponseDto,
  })
  endereco: EnderecoAssociadoResponseDto;

  @ApiProperty({
    description: 'Dados da atividade exercida pelo associado.',
    type: AtividadeAssociadoResponseDto,
    nullable: true,
  })
  atividade: AtividadeAssociadoResponseDto | null;

  @ApiProperty({
    description: 'Data de criação do cadastro.',
    example: '2026-12-25T12:00:00.000Z',
    format: 'date-time',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Data da última atualização do cadastro.',
    example: '2026-12-25T12:30:00.000Z',
    format: 'date-time',
  })
  updatedAt: Date;
}
