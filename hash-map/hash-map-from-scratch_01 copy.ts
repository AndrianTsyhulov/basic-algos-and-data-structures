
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

    _storeKeyValueByIndex(index:number, key: any, value: any){
        this.storage[index] = [key, value]
    }
    
    _registerKeyValue(key: string, value: any) {
        //call hash function -> integer (hash code)
        const givenHashCode = this._assignHash(key)        
        console.log(givenHashCode, '<givenHashCode')

        // get modulo
        const indexToStoreKey = this._calculateIndexBasedOnHash(givenHashCode)

        console.log(indexToStoreKey, '<indexToStoreKey')
        
        // store key by calculated index
        this._storeKeyValueByIndex(indexToStoreKey, key, value)
    }

    // _serchByKey
}

const usableHashMapInstance = new CustomHashMap()

usableHashMapInstance._registerKeyValue('First Key', 232323)
usableHashMapInstance._registerKeyValue('Second Key', 'dffd')
usableHashMapInstance._registerKeyValue('Third Key', 'Sea otter')
usableHashMapInstance._registerKeyValue('Fourth Key', 'Fail')
usableHashMapInstance._registerKeyValue('First Key', { user: 'Mico', age:23})
usableHashMapInstance._registerKeyValue('Sixth Key', 19)
usableHashMapInstance._registerKeyValue('First Key', 'eruyg7w4')
usableHashMapInstance._registerKeyValue('Nineth Key', [982, 3, 45, 6565, 45])
usableHashMapInstance._registerKeyValue('Tenth Key', (function(){ return 'Bouring func result' })())

usableHashMapInstance._printStorage()
