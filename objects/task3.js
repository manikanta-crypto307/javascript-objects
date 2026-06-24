const student = {
    name: "Mani",
    age: 22,
    course: "B.Tech AI",

    address: {
        village: "Mutukula",
        district: "Markapuram"
    }
};

for (let key in student) {
    console.log(key + " : ", student[key]);
}