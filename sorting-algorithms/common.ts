
export const NOP = (...args: Array<any>) => { }

export const DEFAULT_SIZES = [
  500,
  1000,
  10000,
  25000,
  50000,
  75000,
  100000,
]

export const PER_SIZE_SAMPLE_SIZE = 10;

export const generateRandomArray = (N: number) => {
  const retVal = new Array(N);
  for (let i = 0; i < retVal.length; i++) {
    retVal[i] = Math.floor(Math.random() * N)
  }
  return retVal;
}

export const generateRandomSortedArray = (N: number) => {
  const retVal = new Array(N);
  let acc = 0
  for (let i = 0; i < retVal.length; i++) {
    acc += Math.floor(Math.random() * 10)
    retVal[i] = acc;
  }
  return retVal;
}
// type Sample = {
//   size: number;
//   duration: number;
// }

export const generateSamplingCsv = (prepareData, performFn, SIZES = DEFAULT_SIZES) => {
  // const samples = new Array<Sample>();
  for (const size of SIZES) {
    for (let i = 0; i < PER_SIZE_SAMPLE_SIZE; i++) {
      const data = prepareData(size)
      const startTime = Date.now()
      performFn(data)
      const duration = Date.now() - startTime;
      console.log(size + ',' + duration);
      // samples.push({
      //   size,
      //   duration
      // })
    }
  }
  // return samples;
}

// const performFullSearch = (size: number) => hasElt(generateRandomArray(size), 10)

// const asCsvRow = (row: Sample) =>
//   `${row.size},${row.duration}`

