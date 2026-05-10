import { Column, Entity, IsNull, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique('UQ_emp_razon_social',['razon_social'])
export class Empresa {

    @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_idempresa' })
    idempresa : number;

    @Column( 'varchar' , {
        nullable:false
    })
    razon_social: string;

    @Column('varchar'
        , {
            nullable:true
        }
    )
    direccion: string;

    @Column('char',{
        length: 9,
        nullable:true
    })
    telf_empresa

}
