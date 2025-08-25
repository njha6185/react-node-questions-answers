console.log('Implement custom bind, call, and apply')

const obj2 = {
    name:"Nitish obj2"
}
const obj = {
    name:"Nitish",
    age:29,
    fn:function(age){
        console.log('My Name: ', this.name, age)
    }
}

obj.fn(10)
console.log('Bind ====')
const t=obj.fn
let l =t.bind(obj2,15)
l()
console.log('Call ====')
const t1=obj.fn
t1.call(obj2, 45)
console.log('Apply ====')
const t2=obj.fn
t2.apply(obj2, [50])


Function.prototype.myCall=function(context, ...args){
    context=context || globalThis
    const fn = Symbol()
    context[fn]=this
    let result=context[fn](...args)
    delete context[fn]
    return result
}

Function.prototype.myApply=function(context, args){
    context=context||globalThis
    let fn=Symbol()
    context[fn]=this
    let result;
    result = args.length>0?context[fn](...args):context[fn]()
    delete context[fn]
    return result
}

Function.prototype.myBind=function(context, ...args){
    let fn=this
    return function(...callArgs){
        return fn.myCall(context,...[...args,...callArgs])
    }
}

console.log('=======custom bind apply call========')
obj.fn(10)
console.log('Bind ====')
const myt=obj.fn
let myl =myt.myBind(obj2,15)
myl()
console.log('Call ====')
const myt1=obj.fn
myt1.myCall(obj2, 45)
console.log('Apply ====')
const myt2=obj.fn
myt2.myApply(obj2, [50])
