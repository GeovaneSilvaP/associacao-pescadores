import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAssociados1798062312700 implements MigrationInterface {
    name = 'CreateAssociados1798062312700'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`enderecos_associados\` (\`id\` int NOT NULL AUTO_INCREMENT, \`cep\` varchar(8) NOT NULL, \`logradouro\` varchar(150) NOT NULL, \`numero\` varchar(20) NOT NULL, \`complemento\` varchar(100) NOT NULL, \`bairro\` varchar(100) NOT NULL, \`cidade\` varchar(100) NOT NULL, \`estado\` varchar(2) NOT NULL, \`ponto_referencia\` varchar(255) NULL, \`associado_id\` int NOT NULL, UNIQUE INDEX \`REL_abb26710c1d18484ad17e2e512\` (\`associado_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`associados\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nome_completo\` varchar(150) NOT NULL, \`cpf\` varchar(11) NOT NULL, \`data_nascimento\` date NULL, \`sexo\` enum ('masculino', 'feminino', 'outro', 'nao_informado') NULL, \`estado_civil\` enum ('solteiro', 'casado', 'divorciado', 'viuvo', 'separado', 'uniao_estavel') NOT NULL, \`alfabetizacao\` enum ('completamente_alfabetizado', 'capaz_assinar_proprio_nome', 'nao_alfabetizado') NULL, \`tipo_associado\` enum ('pescador_artesanal', 'marisqueiro', 'trabalhador_rural', 'extrativista', 'garimpeiro', 'indigena') NULL, \`escolaridade\` varchar(100) NULL, \`etnia\` varchar(100) NULL, \`profissao\` varchar(100) NULL, \`nome_mae\` varchar(150) NOT NULL, \`nome_pai\` varchar(150) NULL, \`data_filiacao\` date NULL, \`data_admissao\` date NULL, \`data_aposentadoria\` date NULL, \`data_falecimento\` date NULL, \`data_emissao\` date NULL, \`rg\` varchar(30) NOT NULL, \`cnh\` varchar(30) NULL, \`passaporte\` varchar(30) NULL, \`orgao_emissor\` varchar(50) NULL, \`pais_emissor\` varchar(100) NULL, \`primeiro_documento\` varchar(50) NULL, \`naturalidade\` varchar(150) NULL, \`pis\` varchar(20) NULL, \`nit\` varchar(20) NULL, \`nis\` varchar(20) NULL, \`pasep\` varchar(20) NULL, \`titulo_eleitor\` varchar(20) NULL, \`zona_eleitoral\` varchar(10) NULL, \`secao_eleitoral\` varchar(10) NULL, \`whatsapp\` varchar(20) NULL, \`telefone_fixo\` varchar(20) NULL, \`email\` varchar(150) NULL, \`status\` enum ('ativo', 'inativo') NOT NULL DEFAULT 'ativo', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_89a56494e3a5c645b2916bd3ef\` (\`cpf\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`enderecos_associados\` ADD CONSTRAINT \`FK_abb26710c1d18484ad17e2e5127\` FOREIGN KEY (\`associado_id\`) REFERENCES \`associados\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`enderecos_associados\` DROP FOREIGN KEY \`FK_abb26710c1d18484ad17e2e5127\``);
        await queryRunner.query(`DROP INDEX \`IDX_89a56494e3a5c645b2916bd3ef\` ON \`associados\``);
        await queryRunner.query(`DROP TABLE \`associados\``);
        await queryRunner.query(`DROP INDEX \`REL_abb26710c1d18484ad17e2e512\` ON \`enderecos_associados\``);
        await queryRunner.query(`DROP TABLE \`enderecos_associados\``);
    }

}
