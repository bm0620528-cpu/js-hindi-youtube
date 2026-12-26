const name="Bhargav"
const repocount=50
//old way to print : console.log(name+repocount+"value");

console.log(`Hello my name is ${name} and my repocount is ${repocount}`);

const gameName=new String('"Minecraft"')

console.log(gameName[0]);
console.log(gameName.__proto__);

//** various methods of strings */
//Write all methods of strings,, by ursself and keep in mind
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString=gameName.substring(0,4)//for sidha string
console.log(newString);

const anotherstring=gameName.slice(-8,4)//Ulta printing ke liye
console.log(anotherstring);

const newStringOne = "   hitesh    "//removing gaps
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))//changing any word

console.log(url.includes('sundar'))//checking if any word is in line or not

console.log(gameName.split('_'));

//We can use multiple moree string .. see on mdn practice them