class PasswordGenerator {
  constructor() {
    console.log(`Welcome to Password Generator`)
    this.password = ""
  }

  strongPassword(len) {
    if (len < 4) {
      alert(`Your password must be of length >=4`)
    }
    else {

      const lowChar = "abcdefghijklmnopqrstuvwxyz"
      const uppChar = "abcdefghijklmnopqrstuvwxyz".toUpperCase()
      const number = "1234567890"
      const spChar = "!@#$%^&*()?:;'{}[]|-+=/*"

      const lowLen = lowChar.length
      const uppLen = uppChar.length
      const numLen = number.length
      const spchLen = spChar.length
      let i = 0;

      // let pswd = ["lowChar","uppChar","number","spChar"]
      // let pswdlen = [lowLen,"uppLen","numLen","spchLen"]

      let pswd = [lowChar, uppChar, number, spChar]
      let pswdlen = [lowLen, uppLen, numLen, spchLen]

      // console.log("abcdefghijklmnopqrstuvwxyz"[0])
      // console.log(pswd[3][Math.floor(Math.random()*pswdlen[i])])

      while (len) {
        // this.password[i] = lowChar[Math.floor(Math.random()*lowLen)]
        // this.password[i] = uppChar[Math.floor(Math.random()*uppLen)]
        // this.password[i] = number[Math.floor(Math.random()*numLen)]
        // this.password[i] = spChar[Math.floor(Math.random()*spchLen)]
        this.password += pswd[i][Math.floor(Math.random() * pswdlen[i])]

        if (i >= 3) i = 0

        i++;
        len--;
      }

      return this.password;

    }

  }
}

let a = new PasswordGenerator()
console.log(a.strongPassword(10))