console.log('Write a polyfill for instanceof')

function myInstanceof(obj, Constructor){
    if(obj===null && (typeof obj !== "object" && typeof obj !== "function")){
        return false
    }
    let proto=Object.getPrototypeOf(obj)
    while(proto){
        if(proto===Constructor.prototype) return true
        proto=Object.getPrototypeOf(proto)
    }
    return false
}

function Person(name) {
    this.name = name;
  }
  
  const p1 = new Person("Nitish");
  
  console.log(myInstanceof(p1, Person)); // true
  console.log(myInstanceof(p1, Array));  // false
  console.log(myInstanceof([], Array));  // true
  console.log(myInstanceof({}, Object)); // true