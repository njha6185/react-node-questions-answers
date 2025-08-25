class MYEventEmitter{
    event={}
    
    on(eventName,fn){
        this.event[eventName]=this.event[eventName]?[...this.event[eventName],fn]:[fn]
    }

    emit(eventName,...message){
        if(this.event[eventName]){
            this.event[eventName].forEach(fn => {
                fn(...message)
            });
        }else{
            console.log('Event Not found')
        }
    }

    off(eventName,fn){
        if(this.event[eventName]){
            this.event[eventName]=this.event[eventName].filter(tempFn => {
                return tempFn!==fn
            });
        }else{
            console.log('Event Not found')
        }
    }

    once(eventName, fn){
        const wrapper=(...args)=>{ // Use arrow function
            fn(...args);
            this.off(eventName,wrapper);
        }
        this.on(eventName,wrapper)
    }

}


const emitter = new MYEventEmitter();

function listener1(data) {
  console.log("Listener 1 received:", data);
}

function listener2(data) {
  console.log("Listener 2 received:", data);
}

emitter.on("message", listener1);
emitter.on("message", listener2);

emitter.emit("message", "Hello World"); 
// Listener 1 received: Hello World
// Listener 2 received: Hello World

emitter.off("message", listener2);

emitter.emit("message", "Hello again"); 
// Listener 1 received: Hello again

function greet(msg) {
    console.log("Hello:", msg);
  }
emitter.once("welcome", greet);
emitter.emit("welcome", "Nitish");
emitter.emit("welcome", "Again!");

