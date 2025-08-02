// 1) Learning Date() Object
let a = new Date()
let h = a.getHours()
let m = a.getMinutes()
let s = a.getSeconds()
let d = a.getDate()

console.log(`Hour -> ${h}`)
console.log(`Minutes -> ${m}`)
console.log(`second -> ${s}`)
console.log(`date -> ${d}`)


console.log(new Date())
console.log(a.toDateString())
console.log(a.toTimeString())


// Exercise 4


// let time = document.getElementById("time")
// setInterval(()=>{
//   let d = new Date()
//   time.innerHTML = d
  
// }, 1000)