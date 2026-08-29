

export const NOP = (...args: Array<any>) => { }

export const bubbleSort = (numbers: Array<number>) => {
  let temp;
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] > numbers[j]) {
        DEBUG_BUBBLE_SORT({
          "numbers[i]": numbers[i],
          "numbers[j]": numbers[j],
          i, j,
        })
        temp = numbers[i];
        numbers[i] = numbers[j];
        numbers[j] = temp;
      }
    }
  }
}

const DEBUG_BUBBLE_SORT = NOP


const testBubbleSort = (orig: Array<number>, expected: Array<number>) => {
  const actual = [...orig];
  bubbleSort(actual);
  const actualStr = actual.join(",")
  const expectedStr = expected.join(",")
  if (actualStr == expectedStr) {
    console.log("PASS");
  } else {
    console.error("FAIL")
    console.error({ orig, expected, actual })
  }
}

// testBubbleSort([], [])
// testBubbleSort([0], [0])
// testBubbleSort([1], [1])
// testBubbleSort([-1], [-1])
// testBubbleSort([0, 1], [0, 1])
// testBubbleSort([0, 10], [0, 10])
// testBubbleSort([1, 0], [0, 1])
// testBubbleSort([10, 0], [0, 10])
// testBubbleSort([-1, 0], [-1, 0])
// testBubbleSort([0, 1, 2], [0, 1, 2])
// testBubbleSort([0, 2, 1], [0, 1, 2])
// testBubbleSort([1, 2, 0], [0, 1, 2])
// testBubbleSort([1, 2, 1], [1, 1, 2])
// testBubbleSort([1, 2, 1, 3], [1, 1, 2, 3])

import { generateRandomArray, generateSamplingCsv } from './common';
const performBubbleSort = (data) => bubbleSort(data)
const prepareData = (size: number) => generateRandomArray(size)
generateSamplingCsv(prepareData, bubbleSort);