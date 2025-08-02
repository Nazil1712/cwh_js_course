// 1) Searching with ID
// let cTitle = document.getElementById("FirstCardTitle")
// cTitle.style.color = "red"

// 2) Searching with CSS SelectorAll
// let selector = document.querySelectorAll(".card-title")
// console.log(selector)
// selector[0].style.color = "orange"
// selector[1].style.color = "red"
// selector[2].style.color = "green"

// //We must have to apply Index
// let s2 = document.querySelectorAll("#FirstCardTitle")
// s2[0].style.background = "purple"



// Applying functions on particular element
// let s3 = document.querySelectorAll(".card")
// console.log(s3[0])
// let s4 = s3[0].querySelector(".btn")
// s4.style.color = "cyan"


//3) searching with CSS querySelector
// now no need to apply index because it returns only [0]th element
// let s5 = document.querySelector("#FirstCardTitle")
// s5.style.color = "cyan"

// VS

// Can also Apply """ALL""" functions on div
// let s0 = document.querySelector(".card")
// let s5 = s0.querySelector("#FirstCardTitle")
// s5.style.color = "red"



// 4) Searching with Tag Name
// console.log(document.getElementsByTagName("a"))
// console.log(document.body.querySelector(".card").getElementsByTagName("a"))
// console.log(document.body.querySelector(".card").getElementsByTagName("div"))
// console.log(document.body.querySelector(".card").getElementsByTagName("h5"))
// console.log(document.body.querySelector(".card").getElementsByTagName("img"))



// 5) Searching with Class Name
// console.log(document.body.getElementsByClassName("card"))
// console.log(document.body.getElementsByClassName("btn"))



// 6) Searching with Name
console.log(document.getElementsByName("search"))







