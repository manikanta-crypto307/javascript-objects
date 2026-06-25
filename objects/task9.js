const student = {
    name: "Mani",
    age: 22,
    course: "B.Tech AI",

    introduce() {
        console.log("My name is " + this.name);
    },

    details() {
        console.log(this.name + " is " + this.age + " years old and studying " + this.course);
    }
};

student.introduce();
student.details();