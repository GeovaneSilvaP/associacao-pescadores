import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EnderecoAssociadoResponseDto {
  @ApiProperty({
    description: 'Identificador do endereço.',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'CEP do endereço.',
    example: '65000000',
  })
  cep: string;

  @ApiProperty({
    description: 'Nome da rua, avenida ou logradouro.',
    example: 'Rua das Flores',
  })
  logradouro: string;

  @ApiProperty({
    description: 'Número do imóvel.',
    example: '120',
  })
  numero: string;

  @ApiProperty({
    description: 'Complemento do endereço.',
    example: 'Casa',
  })
  complemento: string;

  @ApiProperty({
    description: 'Bairro do endereço.',
    example: 'Centro',
  })
  bairro: string;

  @ApiProperty({
    description: 'Cidade do endereço.',
    example: 'Cajari',
  })
  cidade: string;

  @ApiProperty({
    description: 'Sigla do estado.',
    example: 'MA',
  })
  estado: string;

  @ApiPropertyOptional({
    description: 'Ponto de referência do endereço.',
    example: 'Próximo à praça central',
    nullable: true,
  })
  pontoReferencia: string | null;
}
