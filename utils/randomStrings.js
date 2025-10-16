const crypto = require("crypto")
const generateString = (num=6)=>{
    const finalNum = num / 2
    const string = crypto.randomBytes(finalNum).toString("hex") // abcdef0123456789
    return string
}

module.exports = generateString