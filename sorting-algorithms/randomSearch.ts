export const hasElt = (elts: Array<any>, elt: any): boolean => {
  for (let i = 0; i < elts.length; i++) {
    if (elts[i] === elt) {
      return true;
    }
  }
  return false;
}


const SIZES = [
  10000,
  100000,
  1000000,
  10000000,
  30000000,
  100000000,
  130000000,
]
import { generateRandomArray, generateSamplingCsv } from './common';
const prepareData = (size: number) => generateRandomArray(size)
const performRandomSearch = (data) => hasElt(data, 10)
generateSamplingCsv(performRandomSearch, SIZES);

