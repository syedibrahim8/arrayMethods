// 25. reduce() is an array method in Javascript which
// runs a function on each element of an array
// to reduce it to a single value(like sum,product, or combined result).

// reduce has 3 parameters
// 1. accumulator => stores the previous step
// 2. currentvalue => current array element
// 3. initialvalue => starting value

let num = [1,2,3,4,5,6,7,8,9,10]
let sum = num.reduce((a,b)=>a+b,0)
console.log(sum);

let str = ["h","e","l","l","o"];
let result = str.reduce((a,b)=>a+b)
console.log(result);