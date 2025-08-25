console.log('polyfill example, \n Implement Promise.all, Promise.race, Promise.allSettled (polyfill)');

function myPromiseAll(promiseArr) {
    return new Promise((reso, rej) => {
      if (promiseArr.length === 0) return reso([]);
  
      let res = [];
      let completed = 0;
      promiseArr.forEach((element, index) => {
        Promise.resolve(element)
          .then(data => {
            res[index] = data;
            completed++;
            if (completed === promiseArr.length) reso(res);
          })
          .catch(rej);
      });
    });
  }
  
  function myPromiseRace(promiseArr) {
    return new Promise((reso, rej) => {
      promiseArr.forEach(p => {
        Promise.resolve(p).then(reso).catch(rej);
      });
    });
  }
  
  function myPromiseAllSettled(promiseArr) {
    return new Promise(reso => {
      if (promiseArr.length === 0) return reso([]);
  
      let res = [];
      let completed = 0;
      promiseArr.forEach((p, index) => {
        Promise.resolve(p)
          .then(value => {
            res[index] = { status: "fulfilled", value };
          })
          .catch(reason => {
            res[index] = { status: "rejected", reason };
          })
          .finally(() => {
            completed++;
            if (completed === promiseArr.length) reso(res);
          });
      });
    });
  }
  

// ✅ Test data
const p1 = Promise.resolve(1);
const p2 = new Promise(res => setTimeout(() => res(2), 100));
const p3 = new Promise(res => setTimeout(() => res(3), 50));
const pErr = Promise.reject("error");

// -----------------------------
// 🔹 Test Promise.all Polyfill
// -----------------------------
myPromiseAll([p1, p2, p3]).then(
  res => console.log("myPromiseAll success:", res),
  err => console.log("myPromiseAll fail:", err)
);

Promise.all([p1, p2, p3]).then(
  res => console.log("native Promise.all success:", res),
  err => console.log("native Promise.all fail:", err)
);

// Reject case
myPromiseAll([p1, pErr, p3]).then(
  res => console.log("myPromiseAll success:", res),
  err => console.log("myPromiseAll fail:", err)
);

Promise.all([p1, pErr, p3]).then(
  res => console.log("native Promise.all success:", res),
  err => console.log("native Promise.all fail:", err)
);

// Empty array case
myPromiseAll([]).then(res => console.log("myPromiseAll empty:", res));
Promise.all([]).then(res => console.log("native Promise.all empty:", res));


// -----------------------------
// 🔹 Test Promise.race Polyfill
// -----------------------------
myPromiseRace([p2, p3, p1]).then(
  res => console.log("myPromiseRace result:", res),
  err => console.log("myPromiseRace fail:", err)
);

Promise.race([p2, p3, p1]).then(
  res => console.log("native Promise.race result:", res),
  err => console.log("native Promise.race fail:", err)
);

// Reject case
myPromiseRace([pErr, p2]).then(
  res => console.log("myPromiseRace success:", res),
  err => console.log("myPromiseRace fail:", err)
);

Promise.race([pErr, p2]).then(
  res => console.log("native Promise.race success:", res),
  err => console.log("native Promise.race fail:", err)
);


// -----------------------------
// 🔹 Test Promise.allSettled Polyfill
// -----------------------------
myPromiseAllSettled([p1, pErr, p2]).then(
  res => console.log("myPromiseAllSettled result:", res)
);

Promise.allSettled([p1, pErr, p2]).then(
  res => console.log("native Promise.allSettled result:", res)
);

// Empty array case
myPromiseAllSettled([]).then(res => console.log("myPromiseAllSettled empty:", res));
Promise.allSettled([]).then(res => console.log("native Promise.allSettled empty:", res));
