console.log("js is working here")

function test() {
    if (true) {
        var a = 10;
        let b = 20;
    }

    console.log(a)
    // console.log(b) // error b is not def :- due to scope blocked for let  type 

}

test();


function revArray() {
    let str = "chai aur code";
    return str.split("").reverse().join("");
}
console.log(revArray());


// closures
// A function that remembers variables from its outer scope.
function outerFunc() {
    let count = 10;

    return function innerFunc() {
        count++;
        console.log(count)
    };
}

const counter = outerFunc();

counter();
counter();
counter();

// map 

const nums = [1,2,3,4,5,6];

const multiple = nums.map(num => num*2);

console.log(multiple);

// filter numbers from array which are even or multiple of 2

const even = nums.filter(num => num%2 ===0);
console.log(even);


// reduce()
// it is used to reduce many values into one
// final res-> can be a number , a string , an array , an object , anything
 
//Syntax=> array.reduce((accumulator , currentValue)=> 
// {
       // logic...  
// } ,initialValue)

/*  accumulator :- store the result
    currentValue :- current item in array
    initialValue :- starting value 
 */
 const sum = nums.reduce((accumulator , currentValue)=> accumulator + currentValue, 0);
 console.log(sum)
// array of objs given 



// hoisting 

console.log(x);
var x = 10;    // var is hoisted


// console.log(y);
// let y = 20; // gives an error as let and const cannot be used before declaration


// event handling 

// const btn = document.querySelector("#btn");

// btn.addEventListener("click",()=>{
//     alert("button clicked")
// });

// Debouncing :- 
// Debouncing means:
// “Wait for the user to stop doing something, then run the function.”
/*

 It solve problems like events which fire very frequently:
   keyup
   scroll 
   resize
   mousemove 

   Debouncing reduces unnecessary function calls.
 */

   // if user does not type for specified time then only api calls happens
   // if user interrupt the timer will reset 

   function debounce(func ,delay){
      let timeId;

    return function (...args) {
          clearTimeout(timeId)  // cancel the last call

         timeId =  setTimeout(()=> {  // new timer starts 
             func(...args)  // calling user function again when new typing starts
          }, delay);
       };
   }

   const searching = (query) => {
      console.log(`searching for`,query)
   };
                                    // if user stop for 2 sec then make a api call
   const searchWithDebounce = debounce(searching , 500);

   
   searchWithDebounce('ha')
   searchWithDebounce('har')
   searchWithDebounce('hard')
   searchWithDebounce('hard J')
   searchWithDebounce('hard JS')


   // throttle 

   function throttle(fn ,delay){
      let lastcall =0;

      return function(...args){
        const now = Date.now();
        if(now-lastcall < delay){
            return;
        }
        lastcall = now;
        return fn(...args);
      }
   }
  
   function sendChatMsg(msg){
    console.log(`Sending message`,msg);

   }

   const sendMsg = throttle(sendChatMsg,2000);

   sendMsg('hi')
   sendMsg('hi how')
   sendMsg('hi how are')
   sendMsg('hi how are you')

   

















































const users = [
    {id: 1 , name: "sukh", age: 24},
    {id: 2 , name: "dev", age: 23},
    {id: 3 , name: "Rangoli", age: 22},
];

// return only their names : so we use filter 