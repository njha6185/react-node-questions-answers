class Job_Schedular{
    constructor(){
        this.intervalID=null
        this.paused=false
    }

    start(interval=1000){
        let count=0
        console.log('Interval scheduled, stop to stop or resume, pause')
        if (this.intervalID) this.stop();
        this.intervalID=setInterval(()=>{
            if(!this.paused){
                console.log('Interval Executeing.... ', count++)
            }
        },interval)
        return 'Schedular started...'
    }

    stop(){
        if(!this.intervalID){
            console.log('no schedular available')
            return 'no schedular available'
        }
        clearInterval(this.intervalID)
        this.intervalID=null
        this.paused=false
        console.log('Interval stopped')
        return 'Schedular stopped...'
    }

    pause(){
        if(!this.intervalID){
            console.log('no schedular available')
            return 'no schedular available'
        }
        this.paused=true
        console.log('Interval paused')
        return 'Schedular paused...'
    }

    resume(){
        if(!this.intervalID){
            console.log('no schedular available')
            return 'no schedular available'
        }
        this.paused=false
        console.log('Interval resumed')
        return 'Schedular resumed...'
    }
}

// const scheduler = new Job_Schedular();

// scheduler.start(1000);

// // setTimeout(() => scheduler.pause(), 3000);
// // setTimeout(() => scheduler.resume(), 6000);
// setTimeout(() => scheduler.stop(), 9000);

export default Job_Schedular;