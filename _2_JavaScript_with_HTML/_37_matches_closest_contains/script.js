// 1) matches
// let elem = document.getElementById("id1")
// console.log(elem.matches(".class"))
// console.log(elem.matches(".box"))
// console.log(typeof(elem.matches(".box")))


// 2) closest
// let e2 = document.getElementById("sp1")
// console.log(e2)
// console.log(e2.closest("#sp1"))
// console.log(typeof(e2.closest("#sp1")))

// console.log(e2.closest(".box"))
// console.log(e2.closest("#b1"))
// console.log(e2.closest("#hi1")) //null



// 3)
let id1 = document.getElementById("id1")
let sp1 = document.getElementById("sp1")
console.log(id1.contains(sp1)) //t
console.log(id1.contains(id1)) //t
console.log(sp1.contains(sp1)) //t
console.log(sp1.contains(id1))  //f
console.log(typeof(sp1.contains(id1))) //boolean

// let e1 = document.getElementById("id1")
// let e2 = document.getElementById("sp1")
// console.log(e1.contains(e2))
// console.log(e1.contains(e1))
// console.log(e2.contains(e2))
// console.log(e2.contains(e1))
// console.log(typeof(e2.contains(e1)))