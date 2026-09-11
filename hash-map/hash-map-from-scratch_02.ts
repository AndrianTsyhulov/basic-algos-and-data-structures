type hashTableType = [number, string, any ]


class MyHashMap {
    // private hashTable: [number, string, any ][]; 
    // private hashTable: hashTableType[]; 
    private hashTable: Array<hashTableType>; 
    
    constructor(){
        this.hashTable = []
        this.hashTable.length = 5
    }

    getHashCodeOfKey(key: string): number{
        let index = 0
        let keyByUnicodeNumbers = []

        while(index <= key.length-1){
          
            keyByUnicodeNumbers.push(`${key.charCodeAt(index)}`) 
            index++
        }

        const keyCodeString = keyByUnicodeNumbers.join('')
        const hashCode = parseInt(keyCodeString)
        // console.log(key, ' has a hash code - ', hashCode)

        return hashCode
    }
    

    getIndexByHashCode(hashCode: number): number{
        return  hashCode % this.hashTable.length
    }

    setValueByKey(key: string, value: any): void{
        const hashCode = this.getHashCodeOfKey(key)
        const { index, item } = this.getHashTableItemWithIndex(key, hashCode)
        
        if(!!item && item?.[0] !== hashCode){
            console.error('collision happening, attempt to override value by index - ' + index, this.hashTable[index])    

            return
        }
        else if(!!item && item?.[0] === hashCode){
            console.log('The same value entered');

            return
        } 
        else {            
            this.hashTable[index] = [hashCode, key, value]

            console.log(key, '- set to index', index, 'by hash code - ', hashCode)    
        }
    }

    getHashTableItemWithIndex(key: string, hashCode?: number): { item: hashTableType, index: number} {
        if(!hashCode){
            hashCode = this.getHashCodeOfKey(key)
        }

        const index = this.getIndexByHashCode(hashCode)

        return { index, item: this.hashTable[index]}
    }

    getValueByKey(key: string): any {
        return this.getHashTableItemWithIndex(key)?.item[2]
    }

    printHashMap(){
        console.log('-------- Printing hash table --------')

        let i = 0
        while(i <= this.hashTable.length-1){
           console.log(JSON.stringify(this.hashTable[i]))
           i++
        }
    }

     
}

const instanceOfMyHashMap = new MyHashMap()

instanceOfMyHashMap.setValueByKey('wwieh', "Value as a string")
instanceOfMyHashMap.setValueByKey(String.fromCharCode(11, 9, 11, 9, 10, 5, 10, 1, 10, 4), "Value as a string - re-recorded")
instanceOfMyHashMap.setValueByKey('wwiehwe', "Third value as a string")



instanceOfMyHashMap.printHashMap()

console.log(instanceOfMyHashMap.getValueByKey('wwiehwe'))
console.log(instanceOfMyHashMap.getValueByKey('wwieh'))

