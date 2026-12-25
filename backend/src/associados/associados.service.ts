import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { QueryFailedError } from 'typeorm';
import type { DeepPartial } from 'typeorm';

import { Associado } from './entities/associado.entity.js';

import { AssociadosRepository } from './repositories/associados.repository.js';

import { CreateAssociadoDto } from './dto/create-associado.dto.js';
import { UpdateAssociadoDto } from './dto/update-associado.dto.js';
import { FilterAssociadoDto } from './dto/filter-associado.dto.js';

import { StatusAssociado } from './enums/status-associado.enum.js';

@Injectable()
export class AssociadosService {
  constructor(private readonly associadosRepository: AssociadosRepository) {}

  async criar(dados: CreateAssociadoDto) {
    const cpfExistente = await this.associadosRepository.cpfExiste(dados.cpf);

    if (cpfExistente) {
      throw new ConflictException('Já existe um associado com este CPF.');
    }

    return this.salvarComTratamento(dados);
  }

  async buscarPorId(id: number) {
    const associado = await this.associadosRepository.buscarPorId(id);

    if (!associado) {
      throw new NotFoundException('Associado não encontrado.');
    }

    return associado;
  }

  async listar(filtros: FilterAssociadoDto) {
    return await this.associadosRepository.listar(filtros);
  }

  async atualizar(id: number, dados: UpdateAssociadoDto) {
    const associado = await this.buscarPorId(id);

    if (dados.cpf && dados.cpf !== associado.cpf) {
      const cpfExistente = await this.associadosRepository.cpfExiste(dados.cpf);

      if (cpfExistente) {
        throw new ConflictException('Já existe um associado com este CPF.');
      }
    }

    const { endereco, ...dadosAssociado } = dados;

    Object.assign(associado, dadosAssociado);

    if (endereco) {
      Object.assign(associado.endereco, endereco);
    }

    return this.salvarComTratamento(associado);
  }

  async inativar(id: number) {
    const associado = await this.buscarPorId(id);

    if (associado.status === StatusAssociado.INATIVO) {
      throw new ConflictException('Este associado já está inativo.');
    }

    associado.status = StatusAssociado.INATIVO;

    return this.associadosRepository.salvar(associado);
  }

  private async salvarComTratamento(
    dados: DeepPartial<Associado>,
  ): Promise<Associado> {
    try {
      return await this.associadosRepository.salvar(dados);
    } catch (error: unknown) {
      if (
        error instanceof QueryFailedError &&
        error.driverError?.code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException('Já existe um associado com este CPF.');
      }
      throw error;
    }
  }
}
