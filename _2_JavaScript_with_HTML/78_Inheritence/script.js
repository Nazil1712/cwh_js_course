class Animal{
  constructor(name, color){
    this.AnimalName = name;
    this.AnimalColor = color;
  }

  run(){
    console.log(`${this.AnimalName} is running`)
  }

  shout(){
    console.log(`${this.AnimalName} is shouting`)
  }
}

class Monkey extends Animal{
  eatBanana(){
    console.log(`${this.name} is eating Banana`)
  }
}

let tiger = new Animal("Tiger","Orange")
let m = new Monkey("Chimpu","Brown")

tiger.shout()
m.shout()