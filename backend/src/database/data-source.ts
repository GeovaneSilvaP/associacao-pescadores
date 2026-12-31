import 'dotenv/config';

import { DataSource } from 'typeorm';

import { Associado } from '../associados/entities/associado.entity.js';
import { EnderecoAssociado } from '../associados/entities/endereco-associado.entity.js';
import { AtividadeAssociado } from '../associados/entities/atividade-associado.entity.js';

export default new DataSource({
  type: 'mysql',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [Associado, EnderecoAssociado, AtividadeAssociado],

  migrations: ['src/database/migrations/*.ts'],

  synchronize: false,
  logging: true,

  extra: {
    allowPublicKeyRetrieval: true,
  },
});
