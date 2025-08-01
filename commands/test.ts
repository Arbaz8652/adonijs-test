import base from '#models/base'
import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class Test extends BaseCommand {
  static commandName = 'test:command'
  static description = ''

  static options: CommandOptions = {
    startApp: true,
    staysAlive: true
  }

  async run() {
    base.printSomething("Running test:command")
    process.exit()
  }
}