import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

import { Alfabetizacao } from '../enums/alfabetizacao.enum.js';
import { EstadoCivil } from '../enums/estado-civil.enum.js';
import { Sexo } from '../enums/sexo.enum.js';
import { TipoAssociado } from '../enums/tipo-associado.enum.js';

import { IsCpf } from '../../common/validators/is-cpf.validator.js';

import { CreateEnderecoAssociadoDto } from './create-endereco-associado.dto.js';
import { CreateAtividadeAssociadoDto } from './create-atividade-associado.dto.js';

export class CreateAssociadoDto {
  @ApiProperty({
    description: 'Nome completo do associado.',
    example: 'João da Silva',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nomeCompleto: string;

  @ApiProperty({
    description:
      'CPF do associado, contendo 11 dígitos e sendo matematicamente válido.',
    example: '52998224725',
    minLength: 11,
    maxLength: 11,
  })
  @IsString()
  @Length(11, 11)
  @IsCpf()
  cpf: string;

  @ApiPropertyOptional({
    description: 'Data de nascimento do associado.',
    example: '1990-05-20',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataNascimento?: string;

  @ApiPropertyOptional({
    description: 'Sexo do associado.',
    enum: Sexo,
    example: Sexo.MASCULINO,
  })
  @IsOptional()
  @IsEnum(Sexo)
  sexo?: Sexo;

  @ApiProperty({
    description: 'Estado civil do associado.',
    enum: EstadoCivil,
    example: EstadoCivil.CASADO,
  })
  @IsEnum(EstadoCivil)
  estadoCivil: EstadoCivil;

  @ApiPropertyOptional({
    description: 'Nível de alfabetização do associado.',
    enum: Alfabetizacao,
    example: Alfabetizacao.COMPLETAMENTE_ALFABETIZADO,
  })
  @IsOptional()
  @IsEnum(Alfabetizacao)
  alfabetizacao?: Alfabetizacao;

  @ApiPropertyOptional({
    description: 'Tipo de atividade ou categoria do associado.',
    enum: TipoAssociado,
    example: TipoAssociado.PESCADOR_ARTESANAL,
  })
  @IsOptional()
  @IsEnum(TipoAssociado)
  tipoAssociado?: TipoAssociado;

  @ApiPropertyOptional({
    description: 'Escolaridade do associado.',
    example: 'Ensino médio completo',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  escolaridade?: string;

  @ApiPropertyOptional({
    description: 'Etnia do associado.',
    example: 'Parda',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  etnia?: string;

  @ApiPropertyOptional({
    description: 'Profissão do associado.',
    example: 'Pescador artesanal',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  profissao?: string;

  @ApiProperty({
    description: 'Nome completo da mãe do associado.',
    example: 'Maria da Silva',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nomeMae: string;

  @ApiPropertyOptional({
    description: 'Nome completo do pai do associado.',
    example: 'José da Silva',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  nomePai?: string;

  @ApiPropertyOptional({
    description: 'Data de filiação à associação.',
    example: '2026-01-15',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataFiliacao?: string;

  @ApiPropertyOptional({
    description: 'Data de admissão.',
    example: '2026-01-15',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataAdmissao?: string;

  @ApiPropertyOptional({
    description: 'Data de aposentadoria.',
    example: '2026-01-15',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataAposentadoria?: string;

  @ApiPropertyOptional({
    description: 'Data de falecimento, quando aplicável.',
    example: '2026-01-15',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataFalecimento?: string;

  @ApiProperty({
    description: 'Número do RG do associado.',
    example: '1234567',
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  rg: string;

  @ApiPropertyOptional({
    description: 'Número da CNH do associado.',
    example: '12345678900',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  cnh?: string;

  @ApiPropertyOptional({
    description: 'Número do passaporte.',
    example: 'AB123456',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  passaporte?: string;

  @ApiPropertyOptional({
    description: 'Data de emissão do documento.',
    example: '2020-05-10',
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataEmissao?: string;

  @ApiPropertyOptional({
    description: 'Órgão emissor do documento.',
    example: 'SSP',
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  orgaoEmissor?: string;

  @ApiPropertyOptional({
    description: 'País emissor do documento.',
    example: 'Brasil',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  paisEmissor?: string;

  @ApiPropertyOptional({
    description: 'Primeiro documento de identificação.',
    example: 'RG',
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  primeiroDocumento?: string;

  @ApiPropertyOptional({
    description: 'Naturalidade do associado.',
    example: 'São Luís - MA',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  naturalidade?: string;

  @ApiPropertyOptional({
    description: 'Número do PIS.',
    example: '12345678901',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  pis?: string;

  @ApiPropertyOptional({
    description: 'Número do NIT.',
    example: '12345678901',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  nit?: string;

  @ApiPropertyOptional({
    description: 'Número do NIS.',
    example: '12345678901',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  nis?: string;

  @ApiPropertyOptional({
    description: 'Número do PASEP.',
    example: '12345678901',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  pasep?: string;

  @ApiPropertyOptional({
    description: 'Título de eleitor.',
    example: '123456789012',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  tituloEleitor?: string;

  @ApiPropertyOptional({
    description: 'Zona eleitoral.',
    example: '012',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  zonaEleitoral?: string;

  @ApiPropertyOptional({
    description: 'Seção eleitoral.',
    example: '0123',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  secaoEleitoral?: string;

  @ApiPropertyOptional({
    description: 'Número de WhatsApp.',
    example: '98999999999',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  whatsapp?: string;

  @ApiPropertyOptional({
    description: 'Número de telefone fixo.',
    example: '9833334444',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefoneFixo?: string;

  @ApiPropertyOptional({
    description: 'E-mail do associado.',
    example: 'joao@example.com',
    maxLength: 150,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;

  @ApiProperty({
    description: 'Endereço residencial do associado.',
    type: CreateEnderecoAssociadoDto,
  })
  @ValidateNested()
  @Type(() => CreateEnderecoAssociadoDto)
  endereco: CreateEnderecoAssociadoDto;

  @ApiProperty({
    description: 'Dados da atividade exercida pelo associado.',
    type: CreateAtividadeAssociadoDto,
  })
  @ValidateNested()
  @Type(() => CreateAtividadeAssociadoDto)
  atividade: CreateAtividadeAssociadoDto;
}
