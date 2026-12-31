import {
  Controller,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

import { AssociadosService } from './associados.service.js';

import { CreateAssociadoDto } from './dto/create-associado.dto.js';
import { UpdateAssociadoDto } from './dto/update-associado.dto.js';
import { FilterAssociadoDto } from './dto/filter-associado.dto.js';
import { AssociadoResponseDto } from './dto/associado-response.dto.js';

@ApiTags('Associados')
@Controller('associados')
export class AssociadosController {
  constructor(private readonly associadosService: AssociadosService) {}

  @Post()
  @ApiOperation({
    summary: 'Cadastrar associado',
    description:
      'Cadastra um novo associado, incluindo seus dados pessoais, endereço residencial e atividade exercida.',
  })
  @ApiCreatedResponse({
    description: 'Associado cadastrado com sucesso.',
    type: AssociadoResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Dados enviados inválidos.',
  })
  @ApiConflictResponse({
    description: 'Já existe um associado cadastrado com este CPF.',
  })
  criar(@Body() dados: CreateAssociadoDto) {
    return this.associadosService.criar(dados);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar associados',
    description: 'Lista os associados com filtros e paginação.',
  })
  @ApiOkResponse({
    description: 'Lista de associados retornada com sucesso.',
  })
  @ApiBadRequestResponse({
    description: 'Parâmetros de consulta inválidos.',
  })
  listar(@Query() filtros: FilterAssociadoDto) {
    return this.associadosService.listar(filtros);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar associado por ID',
    description:
      'Retorna os dados pessoais, endereço residencial e atividade de um associado. A atividade poderá ser null caso ainda não tenha sido cadastrada.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do associado.',
    example: 1,
  })
  @ApiOkResponse({
    description: 'Associado encontrado.',
    type: AssociadoResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'ID inválido.',
  })
  @ApiNotFoundResponse({
    description: 'Associado não encontrado.',
  })
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.associadosService.buscarPorId(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar associado',
    description:
      'Atualiza parcialmente os dados pessoais, endereço residencial e atividade do associado. Caso o associado ainda não possua atividade cadastrada, é necessário informar grupoAlvoPesca e localPesca para criá-la.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do associado.',
    example: 1,
  })
  @ApiOkResponse({
    description: 'Associado atualizado com sucesso.',
  })
  @ApiBadRequestResponse({
    description: 'Dados enviados ou ID inválidos.',
  })
  @ApiNotFoundResponse({
    description: 'Associado não encontrado.',
  })
  @ApiConflictResponse({
    description: 'Já existe outro associado cadastrado com este CPF.',
  })
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: UpdateAssociadoDto,
  ) {
    return this.associadosService.atualizar(id, dados);
  }

  @Patch(':id/inativar')
  @ApiOperation({
    summary: 'Inativar associado',
    description:
      'Altera o status do associado para inativo, preservando seu histórico.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do associado.',
    example: 1,
  })
  @ApiOkResponse({
    description: 'Associado inativado com sucesso.',
  })
  @ApiBadRequestResponse({
    description: 'ID inválido.',
  })
  @ApiNotFoundResponse({
    description: 'Associado não encontrado.',
  })
  @ApiConflictResponse({
    description: 'O associado já está inativo.',
  })
  inativar(@Param('id', ParseIntPipe) id: number) {
    return this.associadosService.inativar(id);
  }
}
