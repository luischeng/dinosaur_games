import {stripTypeScriptTypes} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
const source=readFileSync('assets/Trail.ts','utf8').replace('export function createTrail','function createTrail')
const js=stripTypeScriptTypes(source)
writeFileSync('wechat/trail.js',js+'\nif(typeof module!=="undefined")module.exports=createTrail\n')
