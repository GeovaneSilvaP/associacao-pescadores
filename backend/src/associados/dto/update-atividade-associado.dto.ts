import { PartialType } from '@nestjs/swagger';

import { CreateAtividadeAssociadoDto } from './create-atividade-associado.dto.js';

export class UpdateAtividadeAssociadoDto extends PartialType(
  CreateAtividadeAssociadoDto,
) {}
