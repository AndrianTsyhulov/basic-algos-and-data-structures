const DEBUG_BINARY_SEARCH = NOP

const binarySearch = (sorted: Array<number>, num: number): boolean => {
  if (!sorted || !sorted.length) {
    return false;
  }
  if (sorted.length === 1) {
    return sorted[0] === num;
  }
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (sorted[mid] === num) {
      DEBUG_BINARY_SEARCH("sorted[mid] === num")
      return true;
    } else if (sorted[mid] < num) {
      DEBUG_BINARY_SEARCH("sorted[mid] < num", {
        mid,
        left,
        right,
        "sorted[mid]": sorted[mid],
        num
      })
      left = mid + 1;
    } else {
      DEBUG_BINARY_SEARCH("sorted[mid] > num", {
        mid,
        left,
        right,
        "sorted[mid]": sorted[mid],
        num
      })
      right = mid - 1;
    }
  }
  return false
}

const testSearchInSorted = (sorted, num, expected) => {
  const actual = binarySearch(sorted, num);
  if (actual === expected) {
    console.log("PASS");
  } else {
    console.error("FAIL")
    console.error({ sorted, num, expected, actual })
  }
}

// testSearchInSorted([], undefined, false)
// testSearchInSorted([0], 1, false)
// testSearchInSorted([0], 0, true)
// testSearchInSorted([1], 1, true)
// testSearchInSorted([1], 2, false)
// testSearchInSorted([0, 1], 2, false)
// testSearchInSorted([0, 1], 0, true)
// testSearchInSorted([0, 1], 1, true)
// testSearchInSorted([0, 1], -1, false)
// testSearchInSorted([0, 1, 2], 0, true)
// testSearchInSorted([0, 1, 2], 1, true)
// testSearchInSorted([0, 1, 2], 2, true)
// testSearchInSorted([-1], -1, true)
// testSearchInSorted([-1], -1, true)
// testSearchInSorted([0, 0, 1, 2, 2], 1, true)
// testSearchInSorted([0, 0, 1, 2, 2], 0, true)
// testSearchInSorted([0, 0, 1, 2, 2], 2, true)
// testSearchInSorted([0, 0, 1, 2, 2], -1, false)


const SIZES = [
  10000,
  100000,
  1000000,
  10000000,
  30000000,
  100000000,
  1000000000,
  10000000000,
]
import { generateRandomSortedArray, generateSamplingCsv, NOP } from './common';
const performBinarySearch = (numbers) => binarySearch(numbers, 10)
const prepareData = (size: number) => generateRandomSortedArray(size)
generateSamplingCsv(prepareData, performBinarySearch, SIZES);