
// Question1.WAP to print sum of even and odd numbers in specific Range.
// function sum(){
//     var num=Number(prompt("Enter a Number"))
//     var sum=0
//     var sum1=0
//     for(var i=0;i<=num;i++){
//         if(i%2==0){
//             sum=sum+i
//         }
//         else{
//             sum1=sum1+i
//         }
//     }
//     document.writeln(`Even numbers sum: ${sum}`)
//     document.writeln(`Odd numbers sum:${sum1}`)
// }
// sum()
// Question2.WAP to print factorial of any specific Number.
// function fact(){
//     var num=Number(prompt("Enter a Number"))
//     var fact=1
//     for(var i=1;i<=num;i++){
//         fact=fact*i
//     }
//     document.writeln(`Factorial of ${num} is ${fact}`)
// }
// fact()
// Question3.WAP to check whether a number is perfect number or not.
// function checkPerfectNumber() {
//     let num = parseInt(prompt("Enter a number:"));

//     if (num <= 0) {
//         document.writeln(`Not a Perfect Number:${num}`);
//     }

//     let sum = 0;

//     for (let i = 1; i < num; i++) {
//         if (num % i === 0) {
//             sum += i;
//         }
//     }

//     if (sum === num) {
//         document.writeln(`Perfect Number:${num}`);
//     } else {
//         document.writeln(`Not a Perfect Number:${num}`);
//     }
// }

// checkPerfectNumber()


// Question4.WAP to check whether a number is prime number or not.
// function checkPrimeNumber() {
//     var num=Number(prompt("Enter a Number"))
//     for(var i=2;i<num;i++){
//         if(num %i==0){
//             document.writeln(`Not a Prime Number:${num}`)
//             break
//         }
//         else{
//             document.writeln(`Prime Number:${num}`)
//         }
//     }
// }
// checkPrimeNumber()
// Question1.Wap to calculate sum of even and odd digits of a specific number
// function sum(){
//     var num=Number(prompt("Enter a Number"))
//     var sum=0
//     var sum1=0
//     for(var i=0;i<=num;i++){
//         if(i%2==0){
//             sum=sum+i
//         }
//     // return sum
//         else{
//             sum1=sum1+i
//         }
//     }
//     return (`Even numbers sum: ${sum}\nOdd numbers sum:${sum1}`)
// }
// var evenOdd=sum()
// document.writeln(evenOdd)

//Question2.Wap to count even and odd digits in a number.
// function count(){
//     var num=Number(prompt("Enter a Number"))
//     var count=0
//     var count1=0
//     for(var i=0;i<=num;i++){
//         if(i%2==0){
//             count=count+1
//         }
//         else{
//             count1=count1+1
//         }
//     }
//     return(`Even numbers count: ${count}\nOdd numbers count:${count1}`)
// }
// var evenOdd=count()
// document.writeln(evenOdd)

// Question3.Wap to a reverse a number.
// function reverseNumber() {
//     let num = 12345;
//     let reverse = 0;

//     while (num > 0) {
//         let digit = num % 10;
//         reverse = reverse * 10 + digit;
//         num = Math.floor(num / 10);
//     }
//     return reverse
// }
// var reverse=reverseNumber()
// console.log("Reversed number:", reverse);
//Question4.Wap to check whether a number is NEON number or not (1,9)
// function checkNeon() {
//     let num = parseInt(prompt("Enter a number:"))
//     let square = num * num
//     let sum = 0

//     while (square > 0) {
//         let digit = square % 10
//         sum = sum + digit
//         square = parseInt(square / 10)
//     }

//     if (sum === num) {
//         return (`Neon Number:${num}`)
//     } else {
//         return (`Not a Neon Number:${num}`)
//     }
// }

// let Neon=checkNeon()
// document.writeln(Neon)

//Question5.Wap to check a number is Armstrong number or not (1,1532,370,371,407)
// function checkArmstrong(num) {
//     let temp = num
//     let sum = 0
//     let digits = num.toString().length

//     while (temp > 0) {
//         let r = temp % 10
//         sum = sum + r ** digits
//         temp = parseInt(temp / 10)
//     }

//     if (sum === num) {
//         console.log(`An Armstrong Number: ${num}`)
//     } else {
//         console.log(`Not an  Armstrong Number:${num}`)
//     }
// }
// checkArmstrong(1)
// checkArmstrong(1532)
// checkArmstrong(370)
// checkArmstrong(371)
// checkArmstrong(407)

//Question6.Wap to check a number is palindrome Number or not (121,1234321)
// function checkPalindrome(num) {
//     let temp=num
//     let reverse=0
//     while(temp>0){
//         let r=temp%10
//         reverse=reverse*10+r
//         temp=parseInt(temp/10)
//     }
//     if(reverse===num){
//         console.log(`Palindrome Number:${num}`)
//     }
//     else{
//         console.log(`Not a Palindrome Number:${num}`)
//     }
// }
// checkPalindrome(123)
// checkPalindrome(1234321)

// Questions7.Wap to check whether a number is Magical Number or not(81,1458,1729)
// function magicalNumber(num) {
//     let sum

//     while (num > 9) {
//         sum = 0
//         while (num > 0) {
//             sum += num % 10
//             num = Math.floor(num / 10)
//         }
//         num = sum
//     }

//     if (num === 1){
//         console.log(`Magical Number:${num}`)
//     } else {
//         console.log(`Not a Magical Number:${num}`)
//     }
// }

// magicalNumber(81)
// magicalNumber(1458)
// magicalNumber(1729)


//Question1.Wap to print all perfect all perfect numbers (6,28,496,8128)
// function checkPerfectNumber(num) {
//     if (num <= 0) {
//         document.writeln(`Not a Perfect Number:${num}`);
//     }
//     let sum = 0;
//     for (let i = 1; i < num; i++) {
//         if (num % i === 0) {
//             sum += i;
//         }
//     }
//     if (sum === num) {
//         console.log(`Perfect Number:${num}`);
//     } else {
//         console.log(`Not a Perfect Number:${num}`);
//     }
// }

// checkPerfectNumber(60)

//Question2.Wap to print and count all palindrome numbers in a range.
// function checkPalindrome(num) {
//     let temp=num
//     let reverse=0
//     while(temp>0){
//         let r=temp%10
//         reverse=reverse*10+r
//         temp=parseInt(temp/10)
//     }
//     if(reverse===num){
//         return(`Palindrome Number:${num}`)
//     }
//     else{
//         return(`Not a Palindrome Number:${num}`)
//     }
// }
// let palindrome=checkPalindrome(121)
// console.log(palindrome)

//Question3.Wap to print and count all armstrong number(133,370,371,407)
// function checkArmstrong(num) {
//     let temp = num
//     let sum = 0
//     let digits = num.toString().length

//     while (temp > 0) {
//         let r = temp % 10
//         sum = sum + r ** digits
//         temp = parseInt(temp / 10)
//     }

//     if (sum === num) {
//         return(`An Armstrong Number: ${num}`)
//     } else {
//         return(`Not an  Armstrong Number:${num}`)
//     }
// }
// let armstrong=checkArmstrong(56)
// console.log(armstrong)

//Question4.Wap to print all magical numbers(81,1458,1729)
// function magicalNumber(num) {
//     let sum
//     while (num > 9) {
//         sum = 0
//         while (num > 0) {
//             sum += num % 10
//             num = Math.floor(num / 10)
//         }
//         num = sum
//     }

//     if (num === 1){
//         return(`Magical Number:${num}`)
//     } else {
//         return(`Not a Magical Number:${num}`)
//     }
// }

// let magical=magicalNumber(28)
// console.log(magical)

//Question5.Wap to print and count all prime number in a range

// function checkPrimeNumber(num) {
//     for(var i=2;i<num;i++){
//         if(num %i==0){
//             return(`Not a Prime Number:${num}`)
//             break
//         }
//         else{
//             return(`Prime Number:${num}`)
//         }
//     }
// }
// let checkPrime=checkPrimeNumber(20)
// console.log(checkPrime)