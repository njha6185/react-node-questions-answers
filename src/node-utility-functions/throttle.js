const throttling = function(fn, delay){
    let inThrottle, lastFn;
    return function(...args){
      if(!inThrottle){
        fn.apply(this,args)
        inThrottle=true
        lastFn=setTimeout(()=>{
          inThrottle=false
        },delay)
      }
    }
  }

export default throttling;