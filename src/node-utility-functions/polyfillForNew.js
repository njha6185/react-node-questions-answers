console.log('Write a polyfill for new operator')

function myNew(Constructor, ...args){
    let obj={}
    Object.setPrototypeOf(obj,Constructor.prototype)
    const res=Constructor.apply(obj,args)
    return res && (typeof res==='object' ||typeof result === "function" )? res:obj
}

function Person(name, age) {
    this.name = name;
    this.age = age;
  }
  
  const p1 = myNew(Person, "Nitish", 30);
  console.log(p1); // Person { name: 'Nitish', age: 30 }
  console.log(p1 instanceof Person); // true
  