import { BaseModel } from '@adonisjs/lucid/orm'
import emitter from '@adonisjs/core/services/emitter'

class Base extends BaseModel {
  constructor(){
    super()
    console.log("Base class constructor")
    emitter.emit('user:registered', {name: "Base.ts => constructor"})
  }

  public printSomething(data: any):void {
    console.log(data);
  } 
}
export default new Base()