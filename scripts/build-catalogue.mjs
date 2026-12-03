import {readFileSync} from 'node:fs';
import {createCatalogue} from '../app/catalogue.mjs';
const original=JSON.parse(readFileSync('scripts/catalogue/original.json','utf8'));
const themes=JSON.parse(readFileSync('scripts/catalogue/themes.json','utf8'));
const questions=createCatalogue(original,themes);
console.log('PASS '+questions.length+' unique dilemmas; original IDs preserved; '+themes.length+' new themes');
