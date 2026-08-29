// class MyArray {
//     constructor(private storage: number[], private size = 128, private length = 0) {
//         this.size = 128;
//         this.storage = new Array(this.size);
//         this.length = 0;

//     }

//     resize() {
//         const newSize = this.size * 2;
//         const newStorage = new Array(newSize).fill(0) as number[];

//         for (let i = 0; i < this.length; i++) {
//             newStorage[i] = this.storage[i];
//         }

//         this.storage = newStorage;
//         this.size = newSize;
//     }

//     push(elem: number) {
//         if (this.length === this.size) {
//             this.resize();
//         }

//         this.storage[this.length++] = elem;
//     }

//     pop() {
//         return this.storage[this.length--];
//     }
// }

// const mArr = new MyArray();

// mArr.push(1);
// mArr.push(2);
// mArr.push(6);

// console.log(mArr)
// console.log(mArr.pop())
// console.log(mArr)
// mArr.push(35);
// console.log(mArr)

// for (let i = 0; i < 200; i++) {
//     mArr.push(i)
// }

// console.log(mArr)


class MyHashMap {
    private size: number
    public storage: any[];
    // public length: number = 0;
    private mapFactor = 1.5;
    private bloomFilter = 0;   
    constructor(
        // public storage:[],
    ){
        this.size = 128
        this.storage = Array.from({ length: this.size }, () => new Array())//new Array(this.size)
    }
     
    _getHash(key: number): number { // we have index here not hash - _getIndex - for each element get a new index
        if (typeof key === "number")
            return key % this.size // storage.length size use as length
    }

    shouldResize() {
        return (this.length * this.mapFactor) > this.size; //
    }

    resize() {
        const newSize = this.size * 2;
        const newStorage = Array.from({ length: newSize }, () => new Array());

        const oldStorage = this.storage;

        this.storage = newStorage;
        this.size = newSize;
        this.length = 0;


        for(const store of oldStorage) {
            store.forEach(([key, value]: any) => {
                this.put(key, value);
            })
        }
    }

    put(key: number, value: number): void {
        const hash = this._getHash(key);

        const isExist = this._getArr(key);

        this.bloomFilter |= key;

        if (isExist) {
            isExist[1] = value;
            return;
        }

        if (this.shouldResize()) {
            this.resize();
        }

        const store = this.storage[hash];

        store.push([key, value]);

        this.length++;
    }

    _getArr(key: number): any[] {
        const hash = this._getHash(key);

        const store = this.storage[hash];

        return store.find(([k]: any) => k === key)
    }

    get(key: number): number | undefined {
        return this._getArr(key)?.[1];
    }

    has(key: number): boolean {
        return (this.bloomFilter & key) === 0
    }

    // resize()?
    remove(key: number) {
        const hash = this._getHash(key);

        const store = this.storage[hash];

        const idx = store.findIndex(([k]: any) => k === key);

        [store[idx], store[store.length - 1]] = [store[store.length - 1], store[idx]];

        this.length--;

        return store.pop()[1];
    }

}

const ownMap = new MyHashMap();

for (let i = 0; ownMap.length < 128; i += 128) { // that should be regulated by class
    ownMap.put(i, i) // if i do bug, i wouldnt debug it as key i is the same as i value/ I'm a client here - i speak how to make, server adjusts 
}

console.log(JSON.stringify(ownMap))
console.log(JSON.stringify(ownMap.storage[0]))
console.log(ownMap.get(1664))

// ownMap.put(1000, 1000)
// ownMap.put(1024, 1024)
// console.log(ownMap)
// ownMap.put(2048, 2048);
// ownMap.put(1024, 100)
// console.log(JSON.stringify(ownMap))

// ownMap.remove(1024)

// console.log(JSON.stringify(ownMap))


// const createHashMap = () => {


// }

// get rid opf bugs in namnig
// todo separate terms - what response to what
//do not mess key and values and indexes, hash

