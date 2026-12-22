let score = "hitesh"//check for undefined,true,null and moree

///CONVERSIONS:-> FOR VALUES
/*console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);*/
//"33"=>33 ........CHECKINGS
//"33abc"=>NaN ........CHECKINGS
//true=>1; false=>0; ........CHECKINGS



// CONVERSION For booleans
let isloggedin=0;

let booleanisloggedin=Boolean(isloggedin)//b in capital to convert
console.log(booleanisloggedin);
 // 1 => true; 0 => false
 // "" => false
 // "hitesh" => true


  //CONVERSION For STRINGS
  let someNumber = 33

 let stringNumber = String(someNumber)
 console.log(stringNumber);
 console.log(typeof stringNumber);

 //****************************** OPERATIONS ********************** */

 // console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3); .. 2 ka power 3
// console.log(2/3);
// console.log(2%3);



/*let str1 = "hello"
let str2 = " hitesh"

let str3 = str1 + str2
console.log(str3);*/



/*console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2);
console.log(1 + 2 + "2");

console.log( (3 + 4) * 5 % 3);*/


// some moree tricky conversions that we shouldnt use in general

let gamecounter=100;
gamecounter++;//postfix
++gamecounter;//prefix.. now the difference btn both if it
console.log(gamecounter);