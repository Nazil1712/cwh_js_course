//Practice Set3

// Q1
// const marks1 = {Harry:98, Rohan:70, Aakash:7}
for(let i=0; i<Object.keys(marks1).length; i++){
  console.log("The marks of", Object.keys(marks1)[i], " are ", marks1[Object.keys(marks1)[i]])
}

// Q2
// const marks2= {Harry:98, Rohan:70, Aakash:7}
// for(let a in marks2){
//   console.log(marks2[a])
// }


// Q3
// let numb = 3;
// let i;
// while(i!=numb){
//    i = prompt("Enter A number");
//   if(i!=numb){
//   console.log("Try Again")
//   }
// }
// console.log("You have Entered Correct Number")


//Q4
const Mean = (a,b,c,d,e) =>{
  return (a+b+c+d+e)/5;
}

console.log(Mean(1,2,3,4,5))