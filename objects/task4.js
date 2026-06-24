const student = {
    name: "Mani",
    age: 22,
    course: "B.Tech AI"
};

const copiedStudent = {
    ...student
};

copiedStudent.age = 23;
copiedStudent.city = "Markapuram";

console.log("Original Object");
console.log(student);

console.log("Copied Object");
console.log(copiedStudent);