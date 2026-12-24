function calc(a, b) {
  return a + b;
}

const STUDENT = {
  id: 12345,
  firstName: "Christina",
  lastName: "haiyue tan",
  age: calc(20, 5), 
  isEnrolled: true,
  courses: ["CS7025", "Digital Media"]
};

console.log(STUDENT["firstName"]); 
console.log(STUDENT.firstName);    
console.log(STUDENT.age);         

const jsonString = JSON.stringify(STUDENT);
console.log(jsonString);

const parsedObj = JSON.parse(jsonString);
console.log(parsedObj.lastName);   