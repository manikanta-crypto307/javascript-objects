const student = {
    name: "Mani",
    age: 22,

    address: {
        village: "Mutukula",
        district: "Markapuram"
    }
};

const copiedStudent = {
    ...student
};

copiedStudent.address.village = "Guntur";

console.log("Original Object");
console.log(student);

console.log("Copied Object");
console.log(copiedStudent);