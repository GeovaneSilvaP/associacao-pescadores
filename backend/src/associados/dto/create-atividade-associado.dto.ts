import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { GrupoAlvoPesca } from '../enums/grupo-alvo-pesca.enum.js';
import { AmbientePesca } from '../enums/ambiente-pesca.enum.js';
import { LocalPesca } from '../enums/local-pesca.enum.js';
import { CategoriaPesca } from '../enums/categoria-pesca.enum.js';
import { FormaAtuacao } from '../enums/forma-atuacao.enum.js';

export class CreateAtividadeAssociadoDto {
  @ApiProperty({
    enum: GrupoAlvoPesca,
    example: GrupoAlvoPesca.PEIXES,
    description: 'Grupo-alvo da atividade de pesca.',
  })
  @IsEnum(GrupoAlvoPesca)
  grupoAlvoPesca: GrupoAlvoPesca;

  @ApiPropertyOptional({
    enum: AmbientePesca,
    example: AmbientePesca.AGUA_SALGADA,
    description: 'Ambiente onde ocorre a atividade de pesca.',
  })
  @IsOptional()
  @IsEnum(AmbientePesca)
  ambientePesca?: AmbientePesca;

  @ApiPropertyOptional({
    example: 'Galinha, pato e porco',
    description: 'Animais (produtor rural).',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  animaisProdutorRural?: string;

  @ApiProperty({
    enum: LocalPesca,
    example: LocalPesca.RIO,
    description: 'Local onde ocorre a atividade de pesca.',
  })
  @IsEnum(LocalPesca)
  localPesca: LocalPesca;

  @ApiPropertyOptional({
    example: 'MA',
    description: 'Unidade federativa.',
    minLength: 2,
    maxLength: 2,
  })
  @IsOptional()
  @IsString()
  @Length(2, 2)
  uf?: string;

  @ApiPropertyOptional({
    example: 'Vitória do Mearim',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  municipio?: string;

  @ApiPropertyOptional({
    example: 'Rio Mearim',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  local?: string;

  @ApiPropertyOptional({
    example: 'Comunidade São João',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  nomeLocal?: string;

  @ApiPropertyOptional({
    enum: CategoriaPesca,
    example: CategoriaPesca.ARTESANAL,
  })
  @IsOptional()
  @IsEnum(CategoriaPesca)
  categoria?: CategoriaPesca;

  @ApiPropertyOptional({
    enum: FormaAtuacao,
    example: FormaAtuacao.EMBARCADO,
  })
  @IsOptional()
  @IsEnum(FormaAtuacao)
  formaAtuacao?: FormaAtuacao;
}
