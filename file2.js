// let str = "nishan";
// console.log(str.length)
//question 2//
// let string = "i love javascript";
// console.log(string.includes("i"));
// console.log(string.startsWith("l",3));
// console.log(string.endsWith("e",12));
//problem Array using push
// let arr=[ 1,2,3,44,5]
// let num = prompt("Enter the number to add in array");
// num = Number.parseInt(num);
// console.log(arr.push(num));
// console.log(arr);
// l




// let a =[];
// let num;
// do {
//      num= Number(prompt("Enter the no you want to ADD"));
//     console.log(a.push(num));
// }while(num != 1);
// console.log(a);
let arr = [5,10,30,300,2,10];
let div_num = arr.filter(function(arr){
    return arr%10==0;
});
console.log(div_num);



