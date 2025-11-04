// 26.reduceRight() is an array method in Javascript which has the same function of reduce() but in reverse order (from right to left)

let str = ["h","e","l","l","o"];
let output = str.reduceRight((a,b)=>a+b)
console.log(output);