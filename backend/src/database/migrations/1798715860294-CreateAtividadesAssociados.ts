import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAtividadesAssociados1798715860294 implements MigrationInterface {
    name = 'CreateAtividadesAssociados1798715860294'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`atividades_associados\` (\`id\` int NOT NULL AUTO_INCREMENT, \`grupo_alvo_pesca\` enum ('algas', 'crustaceos', 'moluscos', 'marisco', 'peixes', 'quelonios', 'repteis') NOT NULL, \`ambiente_pesca\` enum ('agua_doce_bacia_rio', 'agua_salgada', 'agua_doce') NULL, \`animais_produtor_rural\` varchar(255) NULL, \`local_pesca\` enum ('acude', 'estuario', 'mar', 'lago', 'lagoa', 'rio', 'represa', 'reservatorio', 'laguna') NOT NULL, \`uf\` varchar(2) NULL, \`municipio\` varchar(100) NULL, \`local\` varchar(150) NULL, \`nome_local\` varchar(150) NULL, \`categoria\` enum ('industrial', 'artesanal') NULL, \`forma_atuacao\` enum ('desembarcado', 'embarcado') NULL, \`associado_id\` int NOT NULL, UNIQUE INDEX \`REL_8f715f94c172650bf18a99ad05\` (\`associado_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`atividades_associados\` ADD CONSTRAINT \`FK_8f715f94c172650bf18a99ad057\` FOREIGN KEY (\`associado_id\`) REFERENCES \`associados\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`atividades_associados\` DROP FOREIGN KEY \`FK_8f715f94c172650bf18a99ad057\``);
        await queryRunner.query(`DROP INDEX \`REL_8f715f94c172650bf18a99ad05\` ON \`atividades_associados\``);
        await queryRunner.query(`DROP TABLE \`atividades_associados\``);
    }

}
