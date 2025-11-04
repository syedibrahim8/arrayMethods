// 24. some() is an array method in Javascript which is used to 
// check if at least one element in array passes the condition.
// returns : true if any element passes the condition
// false : if none do

let arr =[2,3,5,7,9]
let check1 = arr.some((x)=>x%2==0)
console.log(check1);