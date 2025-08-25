console.log('Implement memoize(fn)')

function memoize(fn){
    let cache=new Map()
    return function(...args){
        const key = JSON.stringify(args)
        if(cache.has(key)){
            console.log('Getting from cache')
            return cache.get(key)
        }
        console.log('Getting from execution')
        let res=fn.apply(this,args)
        cache.set(key,res)
        return res
    }
}

// slow function
function slowAdd(a, b) {
    for (let i = 0; i < 1e8; i++) {} // simulate heavy work
    return a + b;
  }
  
  const memoizedAdd = memoize(slowAdd);
  
  console.log(memoizedAdd(2, 3)); // Computing result: [2,3] → 5
  console.log(memoizedAdd(2, 3)); // Fetching from cache: [2,3] → 5
  console.log(memoizedAdd(4, 5)); // Computing result: [4,5] → 9
  