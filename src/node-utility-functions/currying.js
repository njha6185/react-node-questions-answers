console.log('Implement curry(fn) for function currying')

function sum(a){
    return function(b){
        if(b) return sum(a+b)
        else return a
    }
}

function mul(a){
    return function(b){
        if(b) return mul(a*b)
        else return a
    }
}

console.log(sum(1)(2)(3)(4)())

console.log(mul(1)(2)(3)(4)())

function curry(a){
    return function(b,c){
        return a+b+c
    }
}

console.log(curry(1)(2,3))