const company = {
    companyName: "Paithacs",

    departments: {
        department1: {
            id: 101,
            name: "Development",
            description: "Develops web applications"
        },

        department2: {
            id: 102,
            name: "Testing",
            description: "Tests software applications"
        },

        department3: {
            id: 103,
            name: "HR",
            description: "Manages employees"
        }
    }
};

for (let key in company.departments) {
    console.log(company.departments[key]);
}

console.log(company.departments.department4?.name);