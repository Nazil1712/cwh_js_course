
// index.html
// console.log(document.body.firstChild.nextSibling)
// console.log(document.body.lastChild.previousSibling)

// console.log(document.body.childNodes)
// console.log(document.body.childNodes[1].parentElement)
// console.log(document.body.childNodes[1].parentNode)

// console.log(document.documentElement.parentNode)
// console.log(document.documentElement.parentElement) 
// beacuse <!DOCTYPE html> is node but not an element that's why it's showing null
//parentElement return element only when there is valid html element is available

// You can also go to inspect and practice this with the help of $1 and $0 etc..........


// harry.html
console.log(document.body.firstChild) //text // parent-div
let a = document.body.firstChild

console.log(a.parentNode) //body // body
console.log(a.parentElement) //body //body
console.log(a.firstChild) //null //fisrt
console.log(a.firstChild.nextSibling) //null //fisrt