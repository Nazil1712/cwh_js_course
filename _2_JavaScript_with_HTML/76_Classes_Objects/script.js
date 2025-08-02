class RailwayForm{
  
  submit(){
    console.log(`${this.passengerName} , your Form is submitted and train No is ${this.trainNo}`)
  }

  cancel(){
    console.log(`${this.passengerName} , your FOrm is cancelled and train No is ${this.trainNo}`)
  }

  // here trainNo is declared as weel as passed as a n argumnet no worrry
  fill(name, trainNo){
    this.passengerName = name;
    this.trainNo = trainNo;
  }
}

let harryForm = new RailwayForm()
let rohanForm1 = new RailwayForm()
let rohanForm2 = new RailwayForm()

harryForm.fill("Harry", 456165)
rohanForm1.fill("Rohan", 555434)
rohanForm2.fill("Rohan", 420420)

harryForm.submit()
rohanForm1.submit()
rohanForm2.submit()
rohanForm2.cancel()