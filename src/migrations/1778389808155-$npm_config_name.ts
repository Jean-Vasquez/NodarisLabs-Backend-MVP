import { MigrationInterface, QueryRunner } from "typeorm";

export class  $npmConfigName1778389808155 implements MigrationInterface {
    name = ' $npmConfigName1778389808155'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "empresa" ("idempresa" int NOT NULL IDENTITY(1,1), "razon_social" varchar(255) NOT NULL, "direccion" varchar(255), "telf_empresa" char(9), CONSTRAINT "UQ_emp_razon_social" UNIQUE ("razon_social"), CONSTRAINT "PK_idempresa" PRIMARY KEY ("idempresa"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "empresa"`);
    }

}
