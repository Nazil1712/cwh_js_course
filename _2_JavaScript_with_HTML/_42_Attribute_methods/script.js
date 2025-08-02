let elem = document.getElementsByClassName("container")[0]


// 1)
// console.log(elem.hasAttribute("class"))
// console.log(elem.hasAttribute("id"))
// console.log(elem.hasAttribute("style"))


// // 2)
// console.log(elem.getAttribute("class"))
// console.log(elem.getAttribute("id"))
// console.log(elem.getAttribute("style"))

// 3)
// console.log("ઢાલવાલા")
// console.log(document.getElementById('first'))
elem.setAttribute("id","first") //Setting the attribute
// console.log(document.getElementById('first'))
// // elem.setAttribute("hidden",true)
// // elem.setAttribute("hidden","true")
// // elem.setAttribute("class","text-red bg-blue d-flex")


// 4) 
// elem.removeAttribute("class")
// elem.removeAttribute("id")
// elem.removeAttribute("style")


// 5) 
console.log(elem.attributes)
console.log(Array.from(elem.attributes))



// data - *         [CUSTOM ATTRBUTE]
console.log(elem.dataset)
console.log(elem.dataset.game)
console.log(elem.dataset.player)

