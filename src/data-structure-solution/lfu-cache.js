console.log('LFU Cache implementation')
class Node{
    constructor(key, value, timeStamp){
        this.key=key
        this.value=value
        this.cnt=1
        this.timeStamp=timeStamp
    }
}

