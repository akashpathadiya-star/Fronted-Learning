
const employee1 = {
    name: "Aman",
    department: "Frontend",
    monthlySalary: 35000,
    experience: 2
};

const employee2 = {
    name: "Riya",
    department: "Backend",
    monthlySalary: 50000,
    experience: 5
};

const employee3 = {
    name: "Karan",
    department: "Testing",
    monthlySalary: 30000,
    experience: 1
};


function displayEmployee() {
    console.log("Name:", this.name);
    console.log("Department:", this.department);
    console.log("Monthly Salary:", this.monthlySalary);
    console.log("Experience:", this.experience, "years");

    let annualSalary = this.monthlySalary * 12;

    console.log("Annual Salary:", annualSalary);
    console.log("----------------------");
}


displayEmployee.call(employee1);
displayEmployee.call(employee2);
displayEmployee.call(employee3);

function checkExperience() {
    if (this.experience >= 3) {
        console.log(this.name, "has 3 or more years of experience.");
    } else {
        console.log(this.name, "has less than 3 years of experience.");
    }
}


checkExperience.call(employee1);
checkExperience.call(employee2);
checkExperience.call(employee3);


