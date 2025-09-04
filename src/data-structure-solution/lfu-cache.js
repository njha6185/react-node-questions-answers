console.log('LFU Cache implementation')
class Node{
    constructor(key, value, timeStamp){
        this.key=key
        this.value=value
        this.cnt=1 // initial frequency 1
        this.next= null
        this.prev=null
    }
}

class LFUCache{
    constructor(capacity){
        this.capacity=capacity
        this.cacheMap=new Map()
        this.freqMap=new Map()
        this.minFreq=0
    }

    get(key){
        // if cache has no key return -1
        if(!this.cacheMap.has(key)){
            return -1
        }
        // get node
        const node=this.cacheMap.get(key)
        // get value
        const res=node.value
        // update cacheMap and frequencyMap
        this.updateFreq(node)
        // return value
        return res
    }

    put(key,value){
        if(this.capacity===0){
            return
        }
        if(this.cacheMap.has(key)){
            const node =this.cacheMap.get(key)
            node.value=value
            this.updateFreq(node)
        }else{
            if(this.cacheMap.size===this.capacity){
                const node = this.freqMap.get(this.minFreq).tail.prev
                this.cacheMap.delete(node.key)
                this.remove(node)
                if(this.freqMap.get(this.minFreq).head.next
                ===this.freqMap.get(this.minFreq).tail){
                    this.freqMap.delete(this.minFreq)
                }
            }
            const node = new Node(key,value)
            this.cacheMap.set(key, node)

            this.minFreq=1
            this.add(node, 1)
        }
    }

    updateFreq(node){
        // get current freq
        const oldFreq= node.cnt
        node.cnt+=1
        // remove this node from current freq list
        this.remove(node)
        // check if doubly linked list has only head and tail then remove that freq
        if(this.freqMap.get(oldFreq).head.next===this.freqMap.get(oldFreq).tail){
            this.freqMap.delete(oldFreq)
            // update min freq
            if(this.minFreq===oldFreq){
                this.minFreq++
            }
        }
        //add node
        this.add(node, node.cnt)
    }

    remove(node){
        const next=node.next
        const prev= node.prev
        next.prev=prev
        prev.next=next
    }

    add(node, cnt){
        // initialise freqmap if not exist
        if(!this.freqMap.has(cnt)){
            const head=new Node(-1,-1)
            const tail = new Node(-1,-1)
            head.next=tail
            tail.prev=head
            this.freqMap.set(cnt,{head,tail})
        }
        // insert node just after head
        const head = this.freqMap.get(cnt).head;
        node.prev=head
        node.next=head.next
        head.next.prev=node
        head.next=node

    }
}


const cache = new LFUCache(2);

cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1) + " ");
cache.put(3, 3);
console.log(cache.get(2) + " ");
cache.put(4, 4);
console.log(cache.get(3) + " ");
console.log(cache.get(4) + " ");
cache.put(5, 5);

