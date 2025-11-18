let m = 5;
let n="5";
let o = "5";
document.writeln(m==n);
document.writeln("<br>");
document.writeln(m===n);
document.writeln("<br>");
document.writeln(m!=n);
document.writeln("<br>");
document.writeln(m!==n);
document.writeln("<br>");
document.writeln(m<n);
document.writeln("<br>");
document.writeln(m>n);
document.writeln("<br>");
let num = 16;
let res = (num % 2==0) ? " even": "odd";
document.writeln(res);let age = 23;
document.writeln(age>18 && age < 30);
let num1=10;
let num2=20;
let num3=30;
let res1=(num<num2<num3)? "num3":"num1";
document.writeln(res1);

document.writeln("Type operators");
document.writeln("<br>");
let p = 10;
document.writeln(p);//10
document.writeln(typeof(p));//number
document.writeln("<br>");
let q = "Hello";
document.writeln(q);//Hello
document.writeln(typeof(q));//string
document.writeln("<br>");
let r = true;
document.writeln(r);//true
document.writeln(typeof(r));//boolean
document.writeln("<br>");
document.writeln("<br>");
console.log(typeof false);

console.log([1,2,3] instanceof String); //true