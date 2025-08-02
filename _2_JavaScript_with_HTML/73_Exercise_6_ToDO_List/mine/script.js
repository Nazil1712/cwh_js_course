const inputBox = document.getElementById("add"),
  listContainer = document.getElementById("list-container"),
  btn = document.getElementById("btn")



const addtask = () => {
  if (inputBox.value === "") {
    alert("You must type something")
  }
  else {
      let li = document.createElement("li")
      li.innerHTML = inputBox.value
      listContainer.appendChild(li)

      let span = document.createElement("span")
      span.innerHTML = "&#10006;"
      li.appendChild(span)
  }
  saveData()
  inputBox.value = ""
}


btn.addEventListener("click", addtask)

inputBox.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addtask()
  }
})


const onClick = (e) => {
  if (e.target.tagName == `LI`) {
    e.target.classList.toggle("checked")
    saveData()
  }
  else if (e.target.tagName == 'SPAN') {
    e.target.parentElement.remove()
    saveData()
  }
}

listContainer.addEventListener("click", onClick)

// Just saved in localStorage
const saveData = ()=>{
  localStorage.setItem("Data", listContainer.innerHTML)
}

const showTask = () =>{
  listContainer.innerHTML = localStorage.getItem("Data")
}

showTask()

