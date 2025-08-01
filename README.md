
# ❗️AdonisJS 6 — Event Emitter Fails in Model Constructor (App Not Booted)

This repository is created to reproduce and get help from the community on an **event emitter issue** in **AdonisJS 6**.

---

## 🐛 Problem Statement

When I try to emit an event from a model constructor, I get an error saying the application is not properly booted. This happens when running a custom Ace command.

---

### 💥 Error

```
TypeError: Cannot read properties of undefined (reading 'emit')

at new Base app/models/base.ts:7
```

---

### 🔍 Code Overview

#### File: `app/models/base.ts`

```ts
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
```

#### File: `commands/TestCommand.ts`

```ts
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
```

---

## ▶️ Steps to Reproduce

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
node ace test:command
```

---

## ❓What I'm Looking For

I need help understanding:
- Why the **event emitter is `undefined`** in this context?
- Is there a **safe way to use `emitter`** from within models (especially the constructor)?
- How to ensure the **AdonisJS app is fully booted** before running such code in commands?

---

## 🛠 Tech Stack

- AdonisJS v6
- Node.js
- Ace commands
- Event emitter (`@adonisjs/core/services/emitter`)

---

## 🙏 Help Appreciated

If you’ve encountered this before or know the correct approach, please open an issue or submit a PR. Any suggestions, workarounds, or official documentation links are welcome.

Thanks in advance! 🙌
