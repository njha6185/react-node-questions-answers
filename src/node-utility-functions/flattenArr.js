console.log('Flatten a deeply nested array/object')

let arr = [1, [2, [3, [4]]]]

console.log(arr.flat(Infinity))

Array.prototype.flatArr=function(){
    let res=[]
    this.forEach((d)=>{
        if(Array.isArray(d)){
            res.push(...d.flatArr())
        }else{
            res.push(d)
        }
    })
    return res
}
console.log(arr.flatArr())

// Nested Object Flattent

const obj = {
    a: 1,
    b: { 
      c: 2,
      d: { e: 3 ,
        k:[23,4,5,6,6]
      }
    }
  };
//   {
//     "a": 1,
//     "b.c": 2,
//     "b.d.e": 3
//   }

function flattenObject(data, res1={}, parentKey){
    let res=res1
    // console.log(data)
    for(let key in data){
        let tempKey = parentKey?`${parentKey}.${key}`:key
        if(key=='flatArr') {
            continue;
        }
        // console.log(tempKey, key)
        if(typeof data[key]==='object'){
            flattenObject(data[key], res,tempKey)
        }
        else{
            res[tempKey]=data[key]
        }
    }
    return res
}

console.log(flattenObject(obj))