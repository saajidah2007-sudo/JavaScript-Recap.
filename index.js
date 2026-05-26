//write a condition to check if someones favourite color is red -- this means you need and 'if' because the word check is there

// write a condition to see of a color is red
// color == red   thats the answer



// write a conditional statement to check if someones favorite color is red
//key words- conditional statement and checl. this means that you're going to need a condition


// brackets in coding [] parenthesis in coding()

//if(condition) -- checks if true
//-------let person1 = "white";

//----if (person1 == red){
  //------console.log(`Their favourite color is red.`)
//------}



// write a conditional statement to check if someones favorite color is red and if it is not mention that they are being difficult

//-------let person1 = "white";

//----if (person1 == red){
  //------console.log(`Their favourite color is red.`)
//------}
// else{
  //  console.log(`You are a couch potato`)
  // }


// write a conditional statement to check if someones favorite color is red and if it is not mention that they are being difficult. Make sure to check if their favourite color is black too

//-------let person1 = "white";

//----if (person1 == red){
  //------console.log(`Their favourite color is red.`);
//------}
//---- else if(person1 =="black"){
//condole.log(`Their favourite color is black`)
//}
// else{
  //  console.log(`You are a couch potato`);
  // }

// write a conditional statement to check if someones favorite color is red and if it is not mention that they are being difficult. Make sure to check if their favourite color is black too. Make sure to check if the person has a favourite color
//Make sure to check if the person has a value(How do I check if there is  value? ==) 
//Make sure to check if the persons favourite colour is not udefined

let person1 = "white";

if (person1 == 'red') {
  console.log("potato")
  console.log(`Their favourite color is red.`);

} else if (person1 == "black") {
  console.log(`Their favourite color is black`);

} else if (person1 === undefined) {
  console.log('Haibo this person doesn\'t have favourite colour');

} else {
  console.log(`You are a couch potato`);
}

//person1 = "white"
switch (person1){//key//cannot check for range of values person1 >= 12/you cannot check for multiple conditions/ person1 == "white" and person1 != undefined
  case 'red':
    console.log("Their favourite colour is red")
    break; 
    //we use breaks in order to break the loop
  case 'black':
    console.log('Their favourtite colour is black')
    break;
  case undefined:
    console.log("Haibo this person doesn\'t have favourite colour");
    break;
  default://else
    console.log('Your colour is ' + person1);
    break;
}

//person1 = "white"
switch (true){
  case (person1 == 'red' && person1 != undefined) ||
  person1 =='green':
    console.log("Their favourite colour is red")
    break; 
    //we use breaks in order to break the loop
  case 'black':
    console.log('Their favourtite colour is black')
    break;
  case undefined:
    console.log("Haibo this person doesn\'t have favourite colour");
    break;
  default://else
    console.log('Your colour is ' + person1);
    break;
}

person1 = 'white'

console.log(person1 == 'red'?'Their colour is red': 'it is not red');

//start //condition//increment/decrement
for (let m=0; m<=10; m++){
  console.log(m);
}

let fruits = ['apple', 'banana', 'strawberry']
//start // condition//increment 
for (let m=0; m< fruits.length; m++){
  console.log(m);
   fruits[0] 
   
}

//Create a for loop that print out the vegetables in a numbered order.
//vegetables:['lettuce', 'tomato', 'avocado', carrot']
let vegetables = ['lettuce', 'tomato', 'avocado', 'carrot']

for (let a=0; a< vegetables.length; a++){
  console.log((a+1) + "." + vegetables[a])
}

//Check if there is a carrot or avocado in your list
//let vegetables = ['lettuce', 'tomato', 'avocado', 'carrot']

for (let a=0; a< vegetables.length; a++){
  if(vegetables[a] == "carrot" || vegetables[a] == "avocado"){
    console.log('There is a ' + vegetables [a] + ' in the list');

  }

}
//let vegetables = ['lettuce', 'tomato', 'avocado', 'carrot']

for (let k of vegetables){
  console.log(k);
}