import { Type } from 'class-transformer';

import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

import { StatusAssociado } from '../enums/status-associado.enum.js';

export class FilterAssociadoDto {
  @ApiPropertyOptional({
    description:
      'Filtra associados pelo nome, permitindo correspondência parcial.',
    example: 'João',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  nome?: string;

  @ApiPropertyOptional({
    description: 'Filtra associados pelo CPF. Aceita de 1 a 11 dígitos.',
    example: '12345678901',
  })
  @IsOptional()
  @IsString()
  @Matches(/^\d{1,11}$/)
  cpf?: string;

  @ApiPropertyOptional({
    description: 'Filtra associados pelo status cadastral.',
    enum: StatusAssociado,
    example: 'ativo',
  })
  @IsOptional()
  @IsEnum(StatusAssociado)
  status?: StatusAssociado;

  @ApiPropertyOptional({
    description: 'Número da página dos resultados.',
    example: 1,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pagina: number = 1;

  @ApiPropertyOptional({
    description: 'Quantidade máxima de registros por página.',
    example: 10,
    default: 10,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limite: number = 10;
}
