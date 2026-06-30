import { IsOptional, isString, IsString } from "class-validator";
import { isStringMsg } from "src/common/validations/validationArguments";

export class CreateEmpresaDto {
    
    @IsString()
    idempresa: string;

    @IsString( { 
        message: isStringMsg
    })
    razon_social: string;

    @IsString( { 
        message: isStringMsg
    })
    ruc: string;

    @IsString()
    @IsOptional()
    direccion: string;

    @IsString()
    @IsOptional()
    telf_empresa: string;

}
