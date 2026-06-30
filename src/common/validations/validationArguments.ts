import { ValidationArguments } from "class-validator";

export  const isStringMsg = (valid:ValidationArguments) =>{

    return `El campo ${valid.property} no puede esta vacío`

}


export  const isLengthMsg = (valid:ValidationArguments ) =>{
    
    const {property, constraints} = valid

    const min =  constraints[0] as  number;
    const max =  constraints[1] as number;


    if(typeof max === "number" && max<min ){
        return `[DEV - ERROR]: El máximo (${max}) no puede ser menor al mínimo (${min})`
    }
     
    let msg = `El campo ${property} debe contener una longitud `

    if(max == null){
        return  msg += `mínima de ${min}`
      }

    if (min === max){
      return  msg += `exacta de ${min}`
    }

    return  msg += `mínima de ${min} y máxima de ${max}`    
}