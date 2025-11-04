// 14. sort() is an array method in Javascript which is used to
// sort the elements based on ascending and decending order
// IIFE - Imediately Invoked Function Expression

// syntax => arrayName.sort()

let arr = [1,4,2,5,7,3,6,9,8,10];
console.log(arr.sort((x,y)=>{
    return x-y;
}));

// optimized
// console.log(arr.sort((x,y)=>x-y))