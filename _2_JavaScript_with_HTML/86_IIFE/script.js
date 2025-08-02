// All Answers Come at a time
/* let prom = new Promise((resolve,reject)=>{
  setTimeout(()=>{
    resolve(456)
  },3000)
})


let fun = async()=>{
  let a = await prom
  console.log(a)
  let b = await prom
  console.log(b)
  let c = await prom
  console.log(c)
}

fun() */




// Second approach --> One By one
/* let prom = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(456)
    }, 3000)
  })
}

let fun = async () => {
  let a = await prom()
  console.log(a)
  let b = await prom()
  console.log(b)
  let c = await prom()
  console.log(c)
}

fun() */


// IIFE
let prom = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(456)
    }, 3000)
  })
}

// (async () => {
//   let a = await prom()
//   console.log(a)
//   let b = await prom()
//   console.log(b)
//   let c = await prom()
//   console.log(c)
// })()

