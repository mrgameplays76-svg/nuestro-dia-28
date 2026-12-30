import {stripTypeScriptTypes} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
const file=name=>new URL(name,import.meta.url)
writeFileSync(file('game.js'),stripTypeScriptTypes(readFileSync(file('game.ts'),'utf8'),{mode:'transform'}))
