let p1 = new Promise((resolve, reject)=>{
  console.log(`I am p1 and i am pending`)
  setTimeout(()=>{
    //resolve can be done using ARRAY, STRING etc.......
    // resolve(true)
    // resolve("HI I AM RESOLVED")
    // resolve([4,5,8,5,69,5])
  },5000)
})

let p2 = new Promise((resolve,reject)=>{
  console.log(`I am p2 & i am pending`)
  setTimeout(()=>{
    reject(new Error("I am an error"))
  },5000)
})

p1.then((value)=>{
  console.log(value)
})

p2.catch((error)=>{
  console.log(error)
})
