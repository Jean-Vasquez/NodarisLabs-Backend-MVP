import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Empresa extends Document{

    
    @Prop({
        unique: true,
        index: true
    })
    idempresa: string;

    @Prop()
    razon_social: string;

    @Prop()
    ruc: string

    @Prop()
    direccion: string;

    @Prop()
    telf_empresa:string

}

export const EmpresaSchema = SchemaFactory.createForClass(Empresa);