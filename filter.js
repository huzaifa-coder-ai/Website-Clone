// let items = ["pen","pencil","marker","cup","table"]



// console.log(items);


// const filtered = items.filter(item => item !== "pen" )

// console.log(filtered)

// console.log(1==1)
// console.log(1==2);
// let fruits =["apple","banana","orange"]
// const filterered = fruits.filter(item =>{return true}   )

// console.log(filterered);



// let num =[1,2,3,4,5]kkk
// const double = num.reduce()
// console.log(double);


// const arr = [3];

// if(arr.length){
//     console.log("Array has value")
// }
// else{
//     console.log("array is empty")
// }

// if(''){
// console.log("if")
// }
// else{
//     console.log("Elsew")
// }


// const arr = [0,"",false]

// const keep = arr.filter(() => 
//     true
//  );
//  console.log(keep)

// const item = [0,"","22",true,false,"Hello",null]

// const trueVal = item.filter(item=>item)
// console.log(trueVal);


// Remove all falsy: arr.filter(Boolean)

// Remove only null and undefined: arr.filter(x => x != null)

// Remove null, undefined, and empty strings but keep 0 & false: arr.filter(x => x != null && x !== "")

// Remove duplicates and falsy: [...new Set(arr)].filter(Boolean)

// if(7 && 77){
//     console.log("True")
// }
// else{
//     console.log("False")
// }

// const numbers = [1,5,3,6,12,32,14]

// const filtered = numbers.filter((item) => { return item % 2 === 0 })

// console.log(filtered)

// const strings  = ["cat","dog","Apple","mango","Banana"];

// const greaterThan = strings.filter((first) =>  first.length > 3 ) 

// console.log(greaterThan)


// const users = [
//     {name :"Huzaifa",active:true},
//     {name :"Bilal", active:false},
//     {name : "Ali",active:true}
// ];

// const activeUsers = users.filter((user) => {return user.active })
// console.log(activeUsers)
// const filterItem = products.filter((item) => {return item.isAvailable && item.price < 4000})

// console.log(filterItem)


// const products = [
//     {name:"laptop", price:5000, isAvailable:true,color:"red"},
//     {name:"iphone", price:3900, isAvailable:true,color:"silver"},
//     {name:"mouse", price:100, isAvailable:false,color:"black"},
//     {name:"keyboard", price:1200, isAvailable:true,color:"white"}
// ]





/*
falsy values :
0
NaN
undefined
null
""
-0
 */


if({}){
    console.log("Hi");
    
}
else{
    console.log("Else")
}