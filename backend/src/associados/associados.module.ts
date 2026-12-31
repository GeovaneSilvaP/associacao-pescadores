import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AssociadosController } from './associados.controller.js';
import { AssociadosService } from './associados.service.js';
import { AssociadosRepository } from './repositories/associados.repository.js';

import { Associado } from './entities/associado.entity.js';
import { EnderecoAssociado } from './entities/endereco-associado.entity.js';
import { AtividadeAssociado } from './entities/atividade-associado.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Associado, EnderecoAssociado, AtividadeAssociado])],
  controllers: [AssociadosController],
  providers: [AssociadosService, AssociadosRepository],
  exports: [AssociadosRepository],
})
export class AssociadosModule {}
