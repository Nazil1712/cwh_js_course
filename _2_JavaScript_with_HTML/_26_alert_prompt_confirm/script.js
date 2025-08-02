// 1) Alert
// alert("Hey how are you")

// 2) Prompt
let a = prompt("Enter the value of a")
a = Number.parseInt(a)
// document.write("The type of a is ", typeof(a))

//prompt with Default Argument
// let b = prompt("Enter", "578");
// b = Number.parseInt(b)
// document.write(b)


// 3) confirm
let flag = confirm("Do you want to write it to the page??")
if(flag){
  document.write(a)
}
else{
  document.write("Please allow me to print")
}
