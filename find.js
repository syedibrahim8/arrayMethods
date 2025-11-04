// 18. find() is an array method in Javascript 
// which returns the first element that satisfies the condition
// returns the element or undefined if not found.

// syntax => arrayName.find(condition)

let num = [2,4,6,8,0];
console.log(num.find((x)=>x > 4));

//or

// let check = num.find((x)=>{
//     return x > 4; 
// })
// console.log(check);