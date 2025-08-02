let p1 = new Promise((resolve,reject)=>{
  setTimeout(()=>{
    resolve(1);
  }, 2000)
})


// // Multiple handlers
// p1.then(()=>{
//   console.log("Congratulations promise has been resolved")
// })

// p1.then(()=>{
//   console.log("Hurray")
// })


// Multiple handlers + promise chaining
p1.then(()=>{
  console.log("Hurray")
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(4)
    }, 6000)
  })
}).then((value)=>{
  console.log(value)
})

p1.then(()=>{
  console.log("Congratulations promise has been resolved")
})