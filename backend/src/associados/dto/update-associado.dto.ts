import { OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

import { CreateAssociadoDto } from './create-associado.dto.js';
import { UpdateEnderecoAssociadoDto } from './update-endereco-associado.dto.js';

export class UpdateAssociadoDto extends PartialType(
  OmitType(CreateAssociadoDto, ['endereco'] as const),
) {
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateEnderecoAssociadoDto)
  endereco?: UpdateEnderecoAssociadoDto;
}