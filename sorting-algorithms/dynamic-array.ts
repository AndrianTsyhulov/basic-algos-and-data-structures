class MyArray {
    constructor() {
        this.size = 128;
        this.storage = new Array(this.size);
        this.length = 0;

    }

    resize() {
        const newSize = this.size * 2;
        const newStorage = new Array(newSize);

        for (let i = 0; i < this.length; i++) {
            newStorage[i] = this.storage[i];
        }

        this.storage = newStorage;
        this.size = newSize;
    }

    push(elem) {
        if (this.length === this.size) {
            this.resize();
        }

        this.storage[this.length++] = elem;
    }

    pop() {
        return this.storage[this.length--];
    }
}

const mArr = new MyArray();

mArr.push(1);
mArr.push(2);
mArr.push(6);

console.log(mArr)
console.log(mArr.pop())
console.log(mArr)
mArr.push(35);
console.log(mArr)

for (let i = 0; i < 200; i++) {
    mArr.push(i)
}

console.log(mArr)
