// let a = prompt("Please enter your Age");
// a = Number.parseInt(a)
// console.log(typeof a)


// //IF-Else
// // if(a>0){
// //   alert("This is a Valid Age");
// // }
// // else{
// //   alert("your age is not valid");
// // }

// // else-if
// if(a<0){
//   alert("Age is not valid");
// }
// else if(a<9){
//   alert("You are kid");
// }
// else if(a<18 && a>=9){
//   alert("You are teen");
// }
// else{
//   alert("You can drive car")
// }




//Switch Case
let a = prompt("Please Enter your Age");
a = Number.parseInt(a);

switch(a){
  case 0 : alert("You are not born Yet");
  break;
  case 1 : alert("You are born who gives you the strength to understand");
  break;
  case 18 : alert("You are baligh now");
  break;
  case 60 : alert("Evereything is finish, you are going to leave everything now");
  break;
  case 100 : alert("You are degraded underground");
  break;

  default:
    alert("Just give your best and trust your lord & beat the sahytan not our brothers")
}



//Ternary OPerators
// let a = prompt("Enter your Age");
// a = Number.parseInt(a);

// console.log("You are", (a<18? "not allowed" : "Allowed"));