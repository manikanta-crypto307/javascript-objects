const student = {
    name: "Mani",
    age: 22,

    address: {
        village: "Mutukula",
        district: "Markapuram"
    }
};

console.log(student.address?.village);
console.log(student.address?.state);