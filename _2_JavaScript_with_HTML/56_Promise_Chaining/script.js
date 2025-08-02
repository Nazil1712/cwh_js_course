// let p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log(`Resolved after 2 sec`)
//     resolve(56)
//   }, 2000)
// })

// p1.then((value) => {
//   console.log(value)
//   let p2 = new Promise((resolve, reject) => {
//     resolve("promise 2")
//   })
//   return p2
// }).then((value) => {
//   console.log("We are done") 
//   /* We are not returning promise, 
//       We are returning constant value here,
//       but javaScript automatically convert this into immediately resolved promise.
//   */
//   return 2
// }).then((value)=>{
//   console.log(value)
// })

// //7:35