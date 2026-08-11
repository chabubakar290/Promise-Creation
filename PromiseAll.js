let promise1 = new Promise((resolve) =>{
    setTimeout(() =>{
        resolve("Promise 1 Success");
    }, 1000);
})

let promise2 = new Promise((resolve) =>{
    setTimeout(() =>{
        resolve("Promise 2 Success");
    }, 2000);
})

Promise.all([promise1, promise2]).then((result)=>{
    console.log(result);
})

