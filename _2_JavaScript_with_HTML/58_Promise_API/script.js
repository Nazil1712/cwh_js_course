let p1 = new Promise((resolve,reject)=>{
  setTimeout(()=>{
    // resolve("Value 1")
    // reject(new Error("Error"))

  }, 1000)
  // }, 11000)
})

let p2 = new Promise((resolve,reject)=>{
  setTimeout(()=>{
    // resolve("Value 2")
    // reject(new Error("Error has been occured"))
  }, 2000)
})

let p3 = new Promise((resolve,reject)=>{
  setTimeout(()=>{
    // resolve("Value 3")
    // reject(new Error("Error"))
  }, 3000)
})


// 1) First approach to print all promises' value
/* p1.then((value)=>{
  console.log(value)
})

p2.then((value)=>{
  console.log(value)
})

p3.then((value)=>{
  console.log(value)
}) */


// 2) Second approach
// let promises_all = Promise.all([p1,p2,p3])
// let promises_all = Promise.allSettled([p1,p2,p3])
// let promises_all = Promise.race([p1,p2,p3])
// let promises_all = Promise.any([p1,p2,p3])
// let promises_all = Promise.resolve(56)
// let promises_all = Promise.reject(new Error("Some error occured"))

promises_all.then((value)=>{
  console.log(value)
}).catch((error)=>{
  console.log(error)
})



