var num=12;
var a=parseInt(window.prompt("Guess the number:"));
for(;a!=num;){
    a=parseInt(window.prompt("Wrong, Try again!"));
}
console.log("Congratulations!.");