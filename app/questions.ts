import original from '../scripts/catalogue/original.json';
import themes from '../scripts/catalogue/themes.json';
import {createCatalogue} from './catalogue.mjs';
export const questions: string[][] = createCatalogue(original,themes);
