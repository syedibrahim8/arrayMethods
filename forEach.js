// 20. forEach() is an array method in Javascript which works as loop
// purpose  : Executes a function for each element
// chainable : no
// returns : undefined
// changes original array : no
// common use : Logging, Saving data
// forEach : just loops - doesn't return anything

let num =[1,2,3,4,5]
num.forEach((x)=>{
    console.log(num);
});

///
let fname=["Syed","Ibrahim","Ali"];
fname.forEach((x)=>{
    console.log(x);
})