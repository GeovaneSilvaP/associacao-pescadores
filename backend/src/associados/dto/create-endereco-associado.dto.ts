import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEnderecoAssociadoDto {
  @ApiProperty({
    description: 'CEP do endereço, contendo exatamente 8 dígitos.',
    example: '65000000',
  })
  @IsString()
  @Length(8, 8)
  cep: string;

  @ApiProperty({
    description: 'Nome da rua, avenida ou logradouro.',
    example: 'Rua das Flores',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  logradouro: string;

  @ApiProperty({
    description: 'Número do imóvel. Aceita números e valores como S/N.',
    example: '120',
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  numero: string;

  @ApiProperty({
    description: 'Complemento do endereço.',
    example: 'Casa',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  complemento: string;

  @ApiProperty({
    description: 'Bairro do associado.',
    example: 'Centro',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  bairro: string;

  @ApiProperty({
    description: 'Cidade onde o associado reside.',
    example: 'Cajari',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cidade: string;

  @ApiProperty({
    description: 'Sigla do estado, contendo exatamente 2 caracteres.',
    example: 'MA',
  })
  @IsString()
  @Length(2, 2)
  estado: string;

  @ApiPropertyOptional({
    description: 'Ponto de referência para localizar o endereço.',
    example: 'Próximo à praça central',
    maxLength: 255,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  pontoReferencia?: string;
}
