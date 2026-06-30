import { Injectable } from '@nestjs/common';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';
import { Model } from 'mongoose';
import { Empresa } from './entities/empresa.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class EmpresaService {

  constructor(

    @InjectModel(Empresa.name)//Para injectar modelos en el servicio
    private readonly EmpresaModel: Model<Empresa> 
    ){}


  async create(createEmpresaDto: CreateEmpresaDto) {

    const { idempresa: idvalidEmpresa} = createEmpresaDto 

    const {idempresa, razon_social} = await this.EmpresaModel.findOne({ idempresa: idvalidEmpresa}).lean().exec()

    
    if (idempresa){
      return `El idempresa ${idempresa} ya se encuentra registrado, Razon Social: ${razon_social}`
    }


    const empresa = await this.EmpresaModel.create(createEmpresaDto)
    return empresa ;
  }

  findAll() {
    return `This action returns all empresa`;
  }

  findOne(id: number) {
    return `This action returns a #${id} empresa`;
  }

  update(id: number, updateEmpresaDto: UpdateEmpresaDto) {
    return `This action updates a #${id} empresa`;
  }

  remove(id: number) {
    return `This action removes a #${id} empresa`;
  }
}
