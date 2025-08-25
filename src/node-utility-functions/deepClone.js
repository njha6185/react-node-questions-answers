console.log('test')
function deepClone(obj){
    return JSON.parse(JSON.stringify(obj))
}

const obj = { a: { b: { c: 10 } } };
const clone = deepClone(obj);
obj.a.b.c = 20;

console.log(obj)
console.log(clone)