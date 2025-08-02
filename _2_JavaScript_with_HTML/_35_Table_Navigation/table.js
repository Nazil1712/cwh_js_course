let table = document.body.firstElementChild.firstElementChild
let tbody = table.tBodies
let tr = table.rows
let td = tr;


console.log(" ")
console.log(table.rows)
console.log(table.caption)
console.log(table.tHead)
console.log(table.tFoot)
console.log(table.tBodies)

console.log(" ")
console.log(tbody[0].rows)
console.log(tbody[1].rows)


console.log(" ")
console.log(tr[0].cells)
console.log(tr[4].cells)


console.log(" ")
console.log(tr[0].sectionRowIndex)
console.log(tr[4].sectionRowIndex)


console.log(" ")
console.log(tr[0].rowIndex)
console.log(tr[4].rowIndex)


console.log(" ")
console.log(tr[0].firstElementChild.cellIndex)
console.log(tr[0].firstElementChild.nextElementSibling.cellIndex)
console.log(tr[0].firstElementChild.nextElementSibling.nextElementSibling.cellIndex)