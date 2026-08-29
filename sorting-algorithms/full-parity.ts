/*
array size: up to 10
Split number of the array into two groups 
so that the sum of nubmers in both groups is the minimal.
Use all nubmers.
Return the minimal difference.
Examples: 
4, 5, 10 => 1. Because 5 + 4 and 10 has difference of 1, which is min.
1, 2 => 1
-1, 1 => 0
1, 1 => 0

- tests
- sampling

*/

interface DifferenceResult {
    rightGroupSum : number
    leftGroupSum: number,
}


// const arrayToSplit = generateRandomSortedArray(10)
const originalArray = [37, 1,  23, 11, 7, 5, 0, 2, 1]

const leftArray = []
const rightArray = []



const n = 34
const currentElement = originalArray[0]

const calculateLoopLength = (n: number) => 2^(n-1)


const fullWalkthrough = (): DifferenceResult => {

    for (let i=0; i < calculateLoopLength(originalArray.length); i++) {
    if (i==0){
        // skip
    } 
    const prevArrayValue = originalArray[--i];
    const currentArrayValue = originalArray[i];

    let isLeft: boolean

    




}

return 
}




const recursive = (leftSumm: number, rightSum: number, i: number ) => {
    const currentValue = originalArray[i]
    
    // const accumulatedSum: number;
    


    //case left

    //case right

    return recursive( leftSumm+currentValue, rightSum, i++)



    // return recursive( leftSumm, rightSum+currentValue, i++  )
}






for (let i=0; i < originalArray.length; i++) {

    if (i===0) {
        leftArray[i] = i;
    } 
    else {

        for ()
        originalArray[] 
    }


    let leftArraySum = 
    let rightArraySum = 

    const firstElementIs: boolean = originalArray[i] + 
    if (condition) {
        
    }



}




// HW

//развернуть рекурсию в цикл - expand recursion to the loop
// sampling
// set maximum 
// optimisations


// or inst of ext recursion - > 
// think about anoether solution  of that algorythm. - not recursion. Not exactly more optimal then that recursion. 