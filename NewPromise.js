new Promise((resolve) => {
    setTimeout(() => {
        resolve("Success");
    }, 1000);
}).then((result) => {
    console.log(result);
})