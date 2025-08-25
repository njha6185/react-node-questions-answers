console.log('Implement your own setTimeout using setInterval')

const mySetTimeOut=function(fn,delay){
    let timerId=setInterval(()=>{
        fn()
        clearInterval(timerId)
    },delay)
    return timerId
}

mySetTimeOut(()=>{
    console.log('setTimeout called')
}, 500)