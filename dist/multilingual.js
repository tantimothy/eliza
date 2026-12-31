/* Word-sense translation via explicit PWN/OMW synset alignment. No cross-version offset guessing. */
(function(root){
'use strict';
if(typeof module!=='undefined'&&!root.ELIZA_MULTILINGUAL){try{require('./data/multilingual.js');}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}}
function command(raw){const D=root.ELIZA_MULTILINGUAL;if(!D)return null;const m=raw.trim().replace(/[?!.]+$/,'').match(/^translate word:\s*(.+?)\s+to\s+(spanish|french|mandarin|chinese|indonesian)$/i);if(!m)return null;const lang=m[2].toLowerCase()==='chinese'?'mandarin':m[2].toLowerCase(),word=m[1].toLowerCase();const ids=D.index[word]||[],matches=ids.filter(id=>D.languages[lang][id]);const words=[...new Set(matches.flatMap(id=>D.languages[lang][id]))].slice(0,25);return {text:words.length?'Possible '+lang+' equivalents for “'+word+'” (different senses): '+words.join(', ')+'.':'No aligned sense in my compact multilingual index.',proof:[{conclusion:'Sense-aligned translation',steps:[D.meta.source,...matches.slice(0,12)]}]};}
const api={command,get meta(){return root.ELIZA_MULTILINGUAL?.meta;},get notices(){return root.ELIZA_MULTILINGUAL?.notices;}};root.ElizaMultilingual=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
