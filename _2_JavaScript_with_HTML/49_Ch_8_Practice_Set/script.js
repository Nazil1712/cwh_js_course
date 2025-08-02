// Q1
// let btn = document.getElementsByTagName("button")

// btn[0].onclick = ()=>{
//   alert("Hey!")
// }

// btn[1].onclick = ()=>{
//   alert("How Are you!")
// }

// btn[2].onclick = ()=>{
//   alert("I am Nazil!")
// }


// Q2
// let approach2 = document.getElementsByClassName("ap2")[0]
// let btn  = approach2.getElementsByTagName("button")

// btn[0].addEventListener("click",()=>{
//   location.href = "https://google.com"
// })

// btn[1].addEventListener("click",()=>{
//   location.href = "https://muftimenk.com"
// })

// btn[2].addEventListener("click",()=>{
//   location = "https://muftitariqmasood.com"
// })


// Q3
let bulb = document.querySelector(".bulb")

setInterval(()=>{
  bulb.classList.toggle("glow")
},500)