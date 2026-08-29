
class CustomHashMap {
    private storage: any[];
    private size: number;
    constructor(){
        this.size = 9
        this.storage = [];
        this.storage.length = this.size;
    }

    _printStorage(){
        // console.log(JSON.stringify(this.storage))
        let i = 0
        while (this.storage.length>i) {
            console.log(this.storage[i])
            i++
        }
    }

    // hash Function
    _assignHash(key: string): number { 
        //random calculation from 0 to 2^64
       
        //simplification
        return Math.floor(Math.random() * 100000000)
        //how to get the same value for the same key each time?
    } 

    _calculateIndexBasedOnHash(hashCode: number): number {
        //calculate modulo
        const fraction =   hashCode % this.size
        
        return fraction 
    }

    _storeKeyByIndex(index:number, key: any){
        
        this.storage[index] = key
    }
    
    _registerKey(key: string) {
        //call hash function -> integer (hash code)
        const givenHashCode = this._assignHash(key)        
        console.log(givenHashCode, '<givenHashCode')

        // get modulo
        const indexToStoreKey = this._calculateIndexBasedOnHash(givenHashCode)

        console.log(indexToStoreKey, '<indexToStoreKey')
        
        // store key by calculated index
        this._storeKeyByIndex(indexToStoreKey, key)
    }

    // _serchByKey
}

const usableHashMapInstance = new CustomHashMap()

usableHashMapInstance._registerKey('First Key')
usableHashMapInstance._registerKey('Second Key')
usableHashMapInstance._registerKey('Third Key')
usableHashMapInstance._registerKey('Fourth Key')
usableHashMapInstance._registerKey('First Key')
usableHashMapInstance._registerKey('Sixth Key')
usableHashMapInstance._registerKey('First Key')
usableHashMapInstance._registerKey('Nineth Key')
usableHashMapInstance._registerKey('Tenth Key')

usableHashMapInstance._printStorage()
