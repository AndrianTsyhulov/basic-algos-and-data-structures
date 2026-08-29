// export const NOP = (...args: Array<any>) => { }




type TreeNode = {
  left: TreeNode | undefined
  right: TreeNode | undefined
  value: number
}

const createTreeNode = (value: number): TreeNode => ({value, left: undefined, right: undefined})

const insert = (node: TreeNode,  value: number) => {
  // i need to add an element to node
  // if (node.value == element) 
  
  if (node.value > value) {//we go left

    if(node.left){ // is left setted?
      insert(node.left, value)
    } else {
      node.left = createTreeNode(value) 
      return; // ejecting the recursion as we set the value?
    } 
  } else if (node.value < value) {//we go right 

    if(node.right){ // is right setted?
      insert(node.right, value)
    } else {
      node.right = createTreeNode(value) 
      return; // ejecting the recursion as we set the value?
    } 
  } 

}

const arr = [123, 123,432,4, 345, 5345, 345,2,76, 0,]


const createTree = (arr: Array<number>) => {
  const root = createTreeNode(arr[0])
  for(let i = 1; i < arr.length; i++) {
    insert(root, arr[i])
  }
  console.log(root)
  return root;
}

const givenTree = createTree(arr)


// const searchInNode = (node: TreeNode, ) {

// }

const search = (node: TreeNode | undefined, value: number) => {
  if (!node) {
    return false
  }
  if(node.value === value) {
    return true
  } else if (node.value > value) {
    return search(node.left, value)
  } else {
    return search(node.right, value)
  }
}

const findInBinaryTree = (tree: TreeNode, searchValue: number): boolean  => {
  if(tree.value === searchValue){
    return true
  } else {
    if (!tree.left && !tree.right) {
      return false
    } else if (!tree.left && tree.right) {
      findInBinaryTree(tree.right, searchValue)
    } else if (tree.left && !tree.right){
      findInBinaryTree(tree.left, searchValue)
    } else {
      findInBinaryTree(tree.right, searchValue)
      findInBinaryTree(tree.left, searchValue)
    }

    
  }
  

  
  return false

findInBinaryTree(givenTree, 5)
findInBinaryTree(givenTree, 5345)

// const DEBUG_BUBBLE_SORT = NOP
// const testQuickSort = (orig: Array<number>, expected: Array<number>) => {
//   const actual = [...orig];
//   quickSort(actual);
//   const actualStr = actual.join(",")
//   const expectedStr = expected.join(",")
//   if (actualStr == expectedStr) {
//     console.log(JSON.stringify(orig), "PASS");
//   } else {
//     console.error(JSON.stringify(orig),"FAIL")
//     console.error({ orig, expected, actual })
//   }
// }

// testQuickSort([], [])
// testQuickSort([0], [0])
// testQuickSort([1], [1])
// testQuickSort([-1], [-1])
// testQuickSort([0, 1], [0, 1])
// testQuickSort([0, 10], [0, 10])
// testQuickSort([1, 0], [0, 1])
// testQuickSort([10, 0], [0, 10])
// testQuickSort([-1, 0], [-1, 0])
// testQuickSort([0, 1, 2], [0, 1, 2])
// testQuickSort([0, 2, 1], [0, 1, 2])
// testQuickSort([1, 2, 0], [0, 1, 2])
// testQuickSort([1, 2, 1], [1, 1, 2])
// testQuickSort([1, 2, 1, 3], [1, 1, 2, 3])

