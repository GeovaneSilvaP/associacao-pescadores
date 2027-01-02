import { OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

import { CreateAssociadoDto } from './create-associado.dto.js';
import { UpdateEnderecoAssociadoDto } from './update-endereco-associado.dto.js';
import { UpdateAtividadeAssociadoDto } from './update-atividade-associado.dto.js';

export class UpdateAssociadoDto extends PartialType(
  OmitType(CreateAssociadoDto, ['endereco', 'atividade'] as const),
) {
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateEnderecoAssociadoDto)
  endereco?: UpdateEnderecoAssociadoDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateAtividadeAssociadoDto)
  atividade?: UpdateAtividadeAssociadoDto;
}
