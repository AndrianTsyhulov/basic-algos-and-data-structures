export const NOP = (...args: Array<any>) => { }

// interface ISorting {
//   originalArray: Array<number>;
//   indexFrom: number;
//   indexTo: number,
//   midIndex: number
// }

export const quickSort = (originalArray: Array<number>) => {
  const lastIndexInArray = originalArray.length-1;
  sortLeftRightRecursively(originalArray, 0, lastIndexInArray);
  return originalArray;
}


partition


const sortLeftRightRecursively = (originalArray: Array<number>, indexFrom: number, indexTo: number)  => {
  if(indexFrom >= indexTo) {
    return;
  }
  const acceptedMidIndex =  Math.floor((indexFrom + indexTo) / 2);
  const midElemVal = originalArray[acceptedMidIndex];
  let i = indexFrom;
  let j = indexTo;

  while(i < j) {
    const originalArrayByI = originalArray[i]
    const originalArrayByJ = originalArray[j]
    
    if(originalArrayByI <= midElemVal){
      i++
    }
    if(originalArrayByJ >= midElemVal) {
      j--
    }

    if(originalArrayByI > midElemVal && originalArrayByJ < midElemVal) {
      const temp = originalArrayByI
      originalArray[i] = originalArrayByJ
      originalArray[j] = temp
      i++
      j--
    }
  }

  if(originalArray[i] > midElemVal) {
    i--;
  }

  sortLeftRightRecursively(originalArray, indexFrom,  acceptedMidIndex);// 1. I. swapped i with midIndex
  sortLeftRightRecursively(originalArray, acceptedMidIndex+1,  indexTo);

  //todo what should I do if originalArrayByI ===  originalArrayByJ ?? // expl of noting problems, putting them into stack
}









const DEBUG_BUBBLE_SORT = NOP


const testQuickSort = (orig: Array<number>, expected: Array<number>) => {
  const actual = [...orig];
  quickSort(actual);
  const actualStr = actual.join(",")
  const expectedStr = expected.join(",")
  if (actualStr == expectedStr) {
    console.log(JSON.stringify(orig), "PASS");
  } else {
    console.error(JSON.stringify(orig),"FAIL")
    console.error({ orig, expected, actual })
  }
}

testQuickSort([], [])
testQuickSort([0], [0])
testQuickSort([1], [1])
testQuickSort([-1], [-1])
testQuickSort([0, 1], [0, 1])
testQuickSort([0, 10], [0, 10])
testQuickSort([1, 0], [0, 1])
testQuickSort([10, 0], [0, 10])
testQuickSort([-1, 0], [-1, 0])
testQuickSort([0, 1, 2], [0, 1, 2])
testQuickSort([0, 2, 1], [0, 1, 2])
testQuickSort([1, 2, 0], [0, 1, 2])
testQuickSort([1, 2, 1], [1, 1, 2])
testQuickSort([1, 2, 1, 3], [1, 1, 2, 3])

