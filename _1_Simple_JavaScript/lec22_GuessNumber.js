let x = ((Math.random()*100)+1);
x = Number.parseInt(x);

let count = 0;

while(true){
  let check = prompt("Enter the number");
  check = Number.parseInt(check);
  count++;

  if(check==x) break;
  else if(check<x && check>0) {
    console.log(check, " is Lesser")
  }
  else if(check>x && check<100){
    console.log(check, "is bigger");
  } 
  else{
    console.log("Please Enter the number betwen 0 and 100")
  }
}

console.log("Yey!! Your guessed it correctly")
console.log("Random Number generated is", x , "Your Score is", 100-count);
console.log("You guessed in", count, "Attempts")






// Second (OWN)


// let choice = confirm("Do you want to play the game?")


// if (choice) {
//   let x = (Math.random() * 101)
//   x = Number.parseInt(x)

//   console.log(x)
//   let guess;
//   let score = -1;
//   let flag  = true;

//   while (true) {
//     guess = prompt("Enter the value") 

//     if(guess==="Exit") {
//       flag = false;
//       break;
//     }

//     guess = Number.parseInt(guess);
//     score++;

//     if(guess==x) break;

//     else if(guess > x){
//       console.log(guess, " is greater")
//     }
     
//     else if(guess < x){
//       console.log(guess, " is lesser ")
//     }

//     else{
//       console.log("Please enter the value in range")
//     }

//   }

//   if(flag)
//   {
//   console.log("Yay, you guessed it correctly ")
//   console.log(`Your guess is ${guess} and random number is ${x}`)
//   console.log(`Your score is`, 100-score)
//   }

//   else{
//   console.log("You quit the game!!!")
//   console.log(`random number generated is ${x}`)
//   }

// }

