import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { DeepPartial } from 'typeorm';

import { Associado } from '../entities/associado.entity.js';
import { FilterAssociadoDto } from '../dto/filter-associado.dto.js';

@Injectable()
export class AssociadosRepository {
  constructor(
    @InjectRepository(Associado)
    private readonly repository: Repository<Associado>,
  ) {}

  async salvar(dados: DeepPartial<Associado>): Promise<Associado> {
    const associado = this.repository.create(dados);

    return this.repository.save(associado);
  }

  async buscarPorId(id: number): Promise<Associado | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        endereco: true,
        atividade: true,
      },
    });
  }

  async buscarPorCpf(cpf: string): Promise<Associado | null> {
    return this.repository.findOne({
      where: { cpf },
    });
  }

  async cpfExiste(cpf: string): Promise<boolean> {
    const quantidade = await this.repository.count({
      where: { cpf },
    });

    return quantidade > 0;
  }

  async listar(filtros: FilterAssociadoDto) {
    const { nome, cpf, status, pagina, limite } = filtros;

    const query = this.repository
      .createQueryBuilder('associado')
      .leftJoinAndSelect('associado.endereco', 'endereco')
      .leftJoinAndSelect('associado.atividade', 'atividade');

    if (nome) {
      query.andWhere('associado.nomeCompleto LIKE :nome', {
        nome: `%${nome}%`,
      });
    }

    if (cpf) {
      query.andWhere('associado.cpf LIKE :cpf', {
        cpf: `%${cpf}%`,
      });
    }

    if (status) {
      query.andWhere('associado.status = :status', { status });
    }

    const [dados, total] = await query
      .orderBy('associado.nomeCompleto', 'ASC')
      .skip((pagina - 1) * limite)
      .take(limite)
      .getManyAndCount();

    const totalPaginas = Math.ceil(total / limite);

    return {
      dados,
      total,
      pagina,
      limite,
      totalPaginas,
      temPaginaAnterior: pagina > 1 && pagina <= totalPaginas,
      temProximaPagina: pagina < totalPaginas,
    };
  }
}
