// let x = function (event) {
//   console.log(event)
//   console.log(event.type)
//   console.log(event.currentTarget)
//   console.log(event.clientX)
//   alert("Hello world 1")
// }

// let y = function () {
//   alert("Hello World 2")
// }

// // 1)
// let btn = document.getElementById("btn")

// btn.addEventListener('click', x);

// // btn.addEventListener('click', y)


// // let choice = prompt("Do you want to remove Event Listener? (y/n)")

// //  This will not work beacause JS ko akaasvani nai hogi ke jo tune 2nd parameter me dala he vo function 
// //  uppr wala function(x) he, JS to esa samjhegi ke ye tune nava function banaya he:-

// // if (choice == "y") {
// //   btn.removeEventListener('click', function () {
// //     alert("Hello world 1")
// //   });
// // } //This will not work......... 


// // if(choice == "y"){
// //   btn.removeEventListener('click',x);
// // }//So we have to pass by Object


// // 2)
// // btn.addEventListener('mouseenter', x)


// // 3) Event Object
