import {stripTypeScriptTypes} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
const source=readFileSync('assets/Motion.ts','utf8').replaceAll('export ','')+'\n'+readFileSync('assets/Trail.ts','utf8').replace(/^import .*Motion.*\n/,'').replace('export function createTrail','function createTrail')
const js=stripTypeScriptTypes(source)
writeFileSync('wechat/trail.js',js+'\nif(typeof module!=="undefined")module.exports=createTrail\n')

await import('./skeletons.mjs')
