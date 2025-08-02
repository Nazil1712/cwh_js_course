// // // Q1, Q2, Q5
// class Complex{
//   constructor(real, imaginary){
//     this.real = real;
//     this.imaginary = imaginary
//   }

//   add(num){
//     this.real = this.real + num.real;
//     this.imaginary = this.imaginary + num.imaginary;
//   }

//   get getReal(){
//     return this.real
//   }

//   set setReal(newReal){
//     this.real = newReal
//   }

//   get getimaginary(){
//     return this.imaginary
//   }

//   set setimaginary(newimaginary){
//     this.imaginary = newimaginary
//   }

// }

// let a = new Complex(6,4)
// let b = new Complex(4,2)

// // a.add(b)
// // console.log(`${a.real} + ${a.imaginary}i`)

// // Q5
// a.setReal = 6
// a.setimaginary = "8i"
// console.log(`${a.getReal} + ${a.getimaginary}`)







// // Q3
// class Human{
//   constructor(name, favFood){
//     this.name = name
//     this.favFood = favFood
//     console.log(`Hey ${name} your favourite food is ${favFood}`)
//   }

//   walk(){
//     console.log(`${this.name} is walking`)
//   }
// }


// class Student extends Human{
//   walk(){
//     console.log(`${this.name} : Student is walking`)
//   }
// }

// let nazil = new Student("Harry","Bhindi")
// nazil.walk()