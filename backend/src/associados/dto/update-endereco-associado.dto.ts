import { PartialType } from '@nestjs/swagger';

import { CreateEnderecoAssociadoDto } from './create-endereco-associado.dto.js';

export class UpdateEnderecoAssociadoDto extends PartialType(CreateEnderecoAssociadoDto) {}