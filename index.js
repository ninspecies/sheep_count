var countSheep = function (num){
  let str = " sheep..."
  let solution = ""
  for (let i = 1; i <= num; i++) {
    solution += `${i}` + str
  }
  return solution 
}