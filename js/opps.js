// const student = {
//   id: 101,
//   name : "priya",
//   grade : 4.5,
//   study : function() {
//     console.log(student.name ," studying");
//   },
//   sleep: function() {
//     console.log(student.name  ,"sleeping");
//   },
//   eat : function() {
//     console.log( student.name ,"eating");
//   }
// };
// console.log("the student name is: " , student.name);
// console.log("the student id is: " , student.id);
// console.log("the student grade is: " , student.grade);
// student.study();
// student.sleep();
// student.eat();


//creating with class//
class student {
    id ;
    name ;
    grade;
    institute = "kodnest";
    // behaviour 
    study() {
        console.log(this.name, " studies");
    }
    eat() {
        console.log(this.name, "eat");
    }
    sleep () {
        console.log(this.name, "sleep");
    }
}
//object creation in js
const s1 = new student();
s1.id=101;
s1.name="priya";
s1.grade =7.8;

console.log(`the id is: ${s1.id}!`);
console.log(`the name is: ${s1.name}!`);
console.log(`the grade is: ${s1.grade}!`);
console.log(`the institue is: ${s1.institute}!`);
s1.eat();
s1.sleep();
s1.study();
const s2 = new student();
s2.id=101;
s2.name="preeti";
s2.grade =7.8;

console.log(`the id is: ${s2.id}!`);
console.log(`the name is: ${s2.name}!`);
console.log(`the grade is: ${s2.grade}!`);
console.log(`the institue is: ${s2.institute}!`);
s2.eat();
s2.sleep();
s2.study();
