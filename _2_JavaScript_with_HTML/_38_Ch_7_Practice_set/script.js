// Q1
// let e1 = document.getElementById("first-elem")
// e1.style.color = "red"

// OR

// let e1 = document.getElementsByTagName("li")
// console.log(e1)
// console.log(e1[0])
// e1[0].style.color = "red"



// Q2
//mentioned in Notebook


// Q3
// let table = document.getElementsByTagName("table")

// console.log(table[0])
// console.log(table[0].firstElementChild)

// let tbody = table[0].firstElementChild //because of AUTOCORRECTION
// tbody.firstElementChild.style.color = "green"
// tbody.lastElementChild.style.color = "green"




// Q4
let li = document.getElementsByTagName("li")
let liArray = Array.from(li)
console.log(liArray)

liArray.forEach((v,i,arr)=>{
  v.style.background = "cyan"
})