import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { GrupoAlvoPesca } from '../enums/grupo-alvo-pesca.enum.js';
import { AmbientePesca } from '../enums/ambiente-pesca.enum.js';
import { LocalPesca } from '../enums/local-pesca.enum.js';
import { CategoriaPesca } from '../enums/categoria-pesca.enum.js';
import { FormaAtuacao } from '../enums/forma-atuacao.enum.js';

export class AtividadeAssociadoResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({
    enum: GrupoAlvoPesca,
    example: GrupoAlvoPesca.PEIXES,
  })
  grupoAlvoPesca: GrupoAlvoPesca;

  @ApiPropertyOptional({
    enum: AmbientePesca,
    nullable: true,
    example: AmbientePesca.AGUA_SALGADA,
  })
  ambientePesca: AmbientePesca | null;

  @ApiPropertyOptional({
    example: 'Galinha, porco e bovino',
    nullable: true,
  })
  animaisProdutorRural: string | null;

  @ApiProperty({
    enum: LocalPesca,
    example: LocalPesca.RIO,
  })
  localPesca: LocalPesca;

  @ApiPropertyOptional({ example: 'MA', nullable: true })
  uf: string | null;

  @ApiPropertyOptional({ example: 'São Luís', nullable: true })
  municipio: string | null;

  @ApiPropertyOptional({
    example: 'Rio próximo à comunidade',
    nullable: true,
  })
  local: string | null;

  @ApiPropertyOptional({
    example: 'Ponto de pesca da comunidade',
    nullable: true,
  })
  nomeLocal: string | null;

  @ApiPropertyOptional({
    enum: CategoriaPesca,
    nullable: true,
    example: CategoriaPesca.ARTESANAL,
  })
  categoria: CategoriaPesca | null;

  @ApiPropertyOptional({
    enum: FormaAtuacao,
    nullable: true,
    example: FormaAtuacao.EMBARCADO,
  })
  formaAtuacao: FormaAtuacao | null;
}
