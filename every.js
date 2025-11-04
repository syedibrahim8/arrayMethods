// 17. every() is an array method in Javascript to
// checks if every element in the array passes a test or condition.
// return boolean value true or false 
// true : if all elements pass the condition, otherwise false

// syntax => arrayName.every()

let num =[2,4,6,8];
console.log(num.every((x)=>x>0));

//or
//  let check = num.every((x)=>{
//     return x>0;
//  })
//  console.log(check);