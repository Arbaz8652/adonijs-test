import base from '#models/base'
import { BaseCommand } from '@adonisjs/core/ace'
import emitter from '@adonisjs/core/services/emitter'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class Test extends BaseCommand {
  static commandName = 'test:command'
  static description = ''

  static options: CommandOptions = {
    startApp: true,
    staysAlive: true
  }

  async run() {
    base.printSomething({sad: "Printing over the instace"})
    emitter.emit('user:registered', {name: "Arbaz Khan"});
    this.logger.info('Hello world from "Test"')

    process.exit()
  }
}