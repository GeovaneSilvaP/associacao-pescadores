import { Module } from '@nestjs/common';
import { AssociadosController } from './associados.controller.js';
import { AssociadosService } from './associados.service.js';

@Module({
  controllers: [AssociadosController],
  providers: [AssociadosService]
})
export class AssociadosModule {}
