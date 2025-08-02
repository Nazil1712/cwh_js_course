// 1) console.log() & console.dir()
// console.log(document.getElementsByTagName('span'))
// console.log(document.getElementsByTagName('span')[0])
// console.dir(typeof(document.getElementsByTagName('span')[0]))

// console.log(" ")
// console.log(" ")
// console.dir(document.getElementsByTagName('span')[0])
// console.dir(typeof(document.getElementsByTagName('span')[0]))



// 2) tagName and nodeName
// console.log(" ")
// console.log(" ")
// console.log(document.body.firstChild.nodeName)
// console.log(document.body.firstChild.tagName)

// console.log(document.body.firstElementChild.nodeName)
// console.log(document.body.firstElementChild.tagName)



// 3) InnerHTML -> Applicable to Element NOde oNLy
let i = document.getElementById('f1')
console.log(typeof(i))
console.log(i.innerHTML)
console.log(typeof(i.innerHTML))

i.innerHTML = "<i> Hey I am Italic </i>"
i.innerHTML = "<b> Hey I am Bold </b>"


// 3)  outerHTML
// let b = document.getElementById('f1')
// console.log(b)

// console.log(b.outerHTML)
// console.log(typeof(b.outerHTML))

// b.outerHTML = "<i> Hey I am Italic </i>"



// 4) If it's not an Element node
// let c = document.body.firstChild
// console.log(c.innerHTML) //Doesn't work beacuse it is not an element Node

// console.log(document.body.firstChild)
// console.log(document.body.firstChild.nodeValue)
// console.log(document.body.firstChild.data)

// let d = document.body.firstChild.nodeValue
// console.log(d)



// 5) textContent
// console.log(document.body.textContent)



// 6) hidden
let e1 = document.getElementById("element")
e1.hidden = true; //To hide


let f2 = document.getElementById('f2')
f2.hidden = false; //To unhide










