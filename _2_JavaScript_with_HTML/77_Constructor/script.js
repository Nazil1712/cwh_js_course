class RailwayForm{
  
  constructor(name, trainNo){
    console.log("Constructor is called")
    this.passengerName = name;
    this.trainNo = trainNo
  }

  submit(){
    console.log(`${this.passengerName} , your Form is submitted and train No is ${this.trainNo}`)
  }

  cancel(){
    console.log(`${this.passengerName} , your FOrm is cancelled and train No is ${this.trainNo}`)
  }

}

let harryForm = new RailwayForm("Harry", 1234)
let rohanForm1 = new RailwayForm("Rohan", 7856)
let rohanForm2 = new RailwayForm("Rohan", 4204)

harryForm.submit()
rohanForm1.submit()
rohanForm2.submit()
rohanForm2.cancel()