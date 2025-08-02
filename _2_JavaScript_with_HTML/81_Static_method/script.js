class Animal{
  constructor(name){
    // this.name  = this.capitalKardo(name) // can't use
    // this.name  = capitalKardo(name) // can't use
    this.name  = Animal.capitalKardo(name) // must have to use with class Name
  }

  walk(){
    console.log(`${this.name} is walking`)
  }

  static capitalKardo(name){
    return name.charAt(0).toUpperCase() + name.slice(1,name.length)
  }
  
}

let j = new Animal("jack")
j.walk()

// console.log(j.capitalKardo("nazil")) // doesn't work
console.log(Animal.capitalKardo("wow"))