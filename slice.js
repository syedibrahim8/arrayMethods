// 23. slice() is an array method in Javascript which is
// used to copy or extract a portion of an array
// withou changing the original one

// syntax => arrayName.slice(from_index,to_length)

let arr = [10,20,30,40];
// index   0  1  2  3
// length  1  2  3  4  
let output = arr.slice(1,3);
console.log(output);
