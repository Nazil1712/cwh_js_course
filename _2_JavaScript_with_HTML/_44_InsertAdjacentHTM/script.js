let elem = document.getElementsByClassName("first")[0]

// elem.insertAdjacentHTML("beforebegin", `<h1> Before begin </h1>`)
// elem.insertAdjacentHTML("beforeend", `<h1> Before End </h1>`)
// elem.insertAdjacentHTML("afterbegin", `<div class="test"> After Begin  </div>`)
// elem.insertAdjacentHTML("afterend", `<div class="test"> After End  </div>`)



// NODE REMOVAL
// elem.remove()
let text = document.body.firstChild
text.remove()

console.log(document.body.firstChild)
