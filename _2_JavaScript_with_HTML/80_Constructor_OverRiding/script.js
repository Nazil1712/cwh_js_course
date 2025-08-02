class Employee{
  constructor(name){
    console.log(`${name}'s Constructor is here`)
  }
  login(){
    console.log(`Emoloyee has logged in`)
  }

  logout(){
    console.log(`Employee has logged out!`)
  }

  requestLeaves(leaves){
    console.log(`Employee has requested ${leaves} leaves - AUTO APROVED`)
  }
}

class Developer extends Employee{
  constructor(name){
    console.log(`${name}'s constructor is here`)
    // console.log(this.name) // not allowing
    super() // must have to call to this
    
  }
  requestCoffee(x){
    console.log(`Developer has requesetd ${x} coffees`)
  }

  requestLeaves(leaves){
    super.requestLeaves(4)
    console.log("One extra is granted!")
    // console.log(`Employee has requested ${leaves} leaves but we will provide ${leaves + 1} leaves (One extra) Enjoy.....................`)
  }
}

let nazil = new Developer()
nazil.login()
nazil.requestLeaves(3)