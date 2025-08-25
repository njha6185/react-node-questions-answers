console.log('Implement retry logic with exponential backoff')
// Sync way
function exponentialBackOff(fn, MAX_RETRIES=5,factor=2,TIMER=100,...args){
    try {
        return fn(...args)
    } catch (error) {
        if(MAX_RETRIES===1){
            throw new Error(error)
        }
        console.log(`Retrying in ${TIMER}ms...`);
        setTimeout(()=>{
            exponentialBackOff(fn,MAX_RETRIES-1, factor,TIMER*factor, ...args)
        },TIMER)
    }
}

let attempt = 0;
function unstableFn() {
  attempt++;
  if (attempt < 4) throw "Fail " + attempt;
  console.log("✅ Success on attempt", attempt);
}

exponentialBackOff(unstableFn, 5);


// Async WAY
async function aExponentialBackOff(fn, MAX_RETRIES=5,factor=2,TIMER=100,...args){
    try {
        return await fn(...args)
    } catch (error) {
        if(MAX_RETRIES===1){
            throw new Error(error)
        }
        console.log(`Retrying in ${TIMER}ms...`);
            await new Promise(resolve => setTimeout(resolve, TIMER));
            return aExponentialBackOff(fn,MAX_RETRIES-1, factor,TIMER*factor, ...args)
    }
}

let aAttempt = 0;
async function aUnstableApi() {
    aAttempt++;
    console.log("aAttempt:", aAttempt);
    if (aAttempt < 4) throw "API error " + aAttempt;
    return "✅ Success on aAttempt " + aAttempt;
}

(async () => {
    try {
        const result = await aExponentialBackOff(aUnstableApi, 5);
        console.log(result);
    } catch (err) {
        console.error("Failed after retries:", err);
    }
})();
