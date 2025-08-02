// Q1
let url = fetch("https://kontests.net/api/v1/all")
let card = document.getElementById("cardContainer")

//filter
let search = document.getElementById("search")
let choice = prompt("Enter keyword")

url.then((response)=>{
  return response.json()
}).then((contest)=>{
  let ihtml = ""
  for(let i in contest){
    let a = contest[i]
    if((a.name).includes(choice)){
    ihtml += `
     <div class="card mx-2 my-3" style="width: 22rem;">
        <img src="https://img.freepik.com/free-vector/gradient-code-logo-with-tagline_23-2148811020.jpg?w=740&t=st=1689504648~exp=1689505248~hmac=db964c8dee4762dd6cbbe95b842d278999a52d73110e17bd763199938aab2714" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${a.name}</h5>
          <p class="card-text">${a.start_time}</p>
          <p class="card-text">${a.end_time}</p>
          <a href="${a.url}" class="btn btn-primary">Explore now</a>
        </div>
      </div>
    `
    }
    
  }
  card.innerHTML = ihtml
})


// Q2, Q3, Q4 (notes APP)
// let a = prompt("Enter the note number")
// let b = prompt("Enter the note")
// localStorage.setItem(a,b)
// console.log(localStorage.getItem(a))

// let del = prompt("Which note you want to delete, enter note number")
// localStorage.removeItem(del)


