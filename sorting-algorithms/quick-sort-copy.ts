export const NOP = (...args: Array<any>) => { }

// interface ISorting {
//   originalArray: Array<number>;
//   indexFrom: number;
//   indexTo: number,
//   midIndex: number
// }

export const quickSort = (originalArray: Array<number>) => {
  // 4 3 1 2
  const lastIndexInArray = originalArray.length - 1;
  sortLeftRightRecursively(originalArray, 0, lastIndexInArray);
  return originalArray;
}

const partition = (originalArray: Array<number>, indexFrom: number, indexTo: number): number => {
  let pivotIdx = Math.floor((indexFrom + indexTo) / 2);
  // 0, 1
  const pivot = originalArray[pivotIdx];

  let i = indexFrom;
  let j = indexTo;

  while (i < j) {
    // if pivot bigger then left then skip
    if (pivot > originalArray[i]) {
      i++;
      // if pivot less then right then skip
    } else if (pivot < originalArray[j]) {
      j--
    } else {
      [originalArray[i], originalArray[j]] = [originalArray[j], originalArray[i]];
      i++;
      j--;
    }
  }

  return j;

}


const sortLeftRightRecursively = (originalArray: Array<number>, indexFrom: number, indexTo: number)  => {
  // if statement
  if (indexFrom >= indexTo) return;
  // partition
  const pivotIdx = partition(originalArray, indexFrom, indexTo);

  sortLeftRightRecursively(originalArray, indexFrom, pivotIdx);
  sortLeftRightRecursively(originalArray, pivotIdx + 1, indexTo)

  //todo what should I do if originalArrayByI ===  originalArrayByJ ?? // expl of noting problems, putting them into stack
}





const DEBUG_BUBBLE_SORT = NOP


const testBubbleSort = (orig: Array<number>, expected: Array<number>) => {
  const actual = [...orig];
  quickSort(actual);
  const actualStr = actual.join(",")
  const expectedStr = expected.join(",")
  if (actualStr == expectedStr) {
    console.log("PASS");
  } else {
    console.error("FAIL")
    console.error({ orig, expected, actual })
  }
}

testBubbleSort([], [])
testBubbleSort([0], [0])
testBubbleSort([1], [1])
testBubbleSort([-1], [-1])
testBubbleSort([0, 1], [0, 1])
testBubbleSort([0, 10], [0, 10])
testBubbleSort([1, 0], [0, 1])
testBubbleSort([10, 0], [0, 10])
testBubbleSort([-1, 0], [-1, 0])
testBubbleSort([0, 1, 2], [0, 1, 2])
testBubbleSort([0, 2, 1], [0, 1, 2])
testBubbleSort([1, 2, 0], [0, 1, 2])
testBubbleSort([1, 2, 1], [1, 1, 2])
testBubbleSort([1, 2, 1, 3], [1, 1, 2, 3])
testBubbleSort([4, 3, 1, 2, 9], [1, 2, 3, 4, 9])

