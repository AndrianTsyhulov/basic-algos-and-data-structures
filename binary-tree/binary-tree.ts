
type NodeType = {
    value: number;
    left: NodeType | undefined
    right: NodeType | undefined
}

const createNode = (value: number): NodeType => {
    const newNode = { value, left: undefined, right: undefined  }
    return newNode
}


const visitNode = (currentNode: NodeType) => {

}

const addNodeToTree = (currentNode: NodeType, newValue: number) => {


    if( newValue === currentNode.value ) {
        return undefined // Todo add more sane output - err or smth
    } 
    else if ( newValue > currentNode.value ){
        if (!currentNode.right) {
            const addedNode =  createNode(newValue)
            currentNode.right = addedNode // if i have it in my mind i need just to type it out as an opbvious stuff
            return addedNode
        } else {
            return addNodeToTree(currentNode.right, newValue)
        }

    } 


    else if ( newValue < currentNode.value ){
        if (!currentNode.left) {
            const addedNode =  createNode(newValue)
            currentNode.left = addedNode 
            return addedNode

        } else {
            return addNodeToTree(currentNode.left, newValue)
        }
    } 


}


// to have root
// having a function that wil print

type TreeType = {
    root: NodeType | undefined;
}
const addValueToTree = (tree: TreeType, newValue: number) => {
    if (!tree.root) {
        tree.root = createNode(newValue)
        return tree.root
    } else {
       return addNodeToTree(tree.root, newValue)
    }
}


const addValueToTreeAndPrintDiagnostics = (tree: TreeType, value: number) => {
    console.log(addValueToTree(tree, value))
    console.log(JSON.stringify(tree, undefined, 2))
    console.log("----")
}



//find

//next - visitor - do it as not pronting all tree but showing the path to that node. path is result agnistic - wether i fnd node value as current value or not-  i had a path

const findNodeInTree = (currentNode: NodeType, newValue: number): boolean => {


    if( newValue === currentNode.value ) {
        return true
    } 
    else if ( newValue > currentNode.value ){
        if (!currentNode.right) {
            return false
        } else {
            return findNodeInTree(currentNode.right, newValue)

        }

    } 


    else if ( newValue < currentNode.value ){
        if (!currentNode.left) {
            return false

        } else {
            return findNodeInTree(currentNode.left, newValue)
        }
    } 
}

const findValueInTree = (tree: TreeType, newValue: number): boolean => {
    if (!tree.root) {
        return false
    } else {
       return findNodeInTree(tree.root, newValue)
    }
}

console.log("---- FIND NODE IN TREE ----")


const findValueToTreeAndPrintDiagnostics = (tree: TreeType, value: number) => {
 console.log(findValueInTree(tree, value))
    console.log(JSON.stringify(tree, undefined, 2))
    console.log("----")
}





// REMOVE ELEMENT FROM TREE
// If remove root - delete, or 


const deleteValueInTree = (tree: TreeType, newValue: number): boolean => {
    if (!tree.root) {
        return false
    } else {
       return findNodeInTree(tree.root, newValue)
    }
}




console.log("---- DELETE NODE IN TREE ----")

const deleteValueToTreeAndPrintDiagnostics = (tree: TreeType, value: number) => {
 console.log(deleteValueInTree(tree, value))
    console.log(JSON.stringify(tree, undefined, 2))
    console.log("----")
}


const tree: TreeType = { root: undefined }

// console.log(addNodeToTree (inputTree, 5));
addValueToTreeAndPrintDiagnostics(tree, 4)
addValueToTreeAndPrintDiagnostics(tree, 5)
addValueToTreeAndPrintDiagnostics(tree, 3)
addValueToTreeAndPrintDiagnostics(tree, 3)
addValueToTreeAndPrintDiagnostics(tree, 7)
addValueToTreeAndPrintDiagnostics(tree, 12)
addValueToTreeAndPrintDiagnostics(tree, 20)


findValueToTreeAndPrintDiagnostics(tree, 15)

findValueToTreeAndPrintDiagnostics(tree, 4)