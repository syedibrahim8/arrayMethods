// 22. filter() is an array method in Javascript which
// creates a new array filled with elements that passes a test/condition
// It doesn't change the original array.

// syntax => arrayName.filter(condition)

let arr =[1,2,3,4,5,6,7,8,9,10];
let output = arr.filter((x)=>x%2==0)
console.log(output);

///

let classRoom = [
    {
        fname : "Syed",
        age : 20
    },
    {
        fname : "Ibrahim",
        age : 40
    },
    {
        fname : "Ali",
        age : 45
    }
]
console.log(classRoom.filter((x)=>x.age>30));