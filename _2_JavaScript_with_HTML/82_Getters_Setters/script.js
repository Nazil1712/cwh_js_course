class Bird{
  constructor(Birdname){
    this.Birdname = Birdname
  }

  fly(){
    console.log(`I am flying`)
  }

  get getName(){
    return this.Birdname
  }
  set setName(name){
    this.Birdname = name
  }
}


class Peacock extends Bird{
  openFeathers(){
    console.log("Opening the feather WOOOOOOOOOOOOOOOOOOW.....")
  }
}


// Getters And Setters
// let parrot = new Bird("parrot")
// parrot.fly()

// // console.log(parrot.getName()) // error -> GetName() is not a function
// console.log(parrot.getName) 


// parrot.setName = "Tota"
// console.log(parrot.Birdname)


// instance of
let parrot = new Bird("parrot")
let a = 56;
let p1 = new Peacock()
let b = new Bird()


console.log(parrot instanceof Bird)  //true
console.log(p1 instanceof Bird)  //true
console.log(b instanceof Bird)  //true
console.log(p1 instanceof Peacock)  //true
console.log(" ")
console.log(b instanceof Peacock) // false
console.log(a instanceof Peacock)  // false
console.log(a instanceof Peacock) // false
