
const employee1 = {
    name: "Aarav",
    taskScore: 85,
    attendanceScore: 90,
    projectScore: 80
};

const employee2 = {
    name: "Meera",
    taskScore: 75,
    attendanceScore: 95,
    projectScore: 88
};

const employee3 = {
    name: "Dev",
    taskScore: 92,
    attendanceScore: 85,
    projectScore: 90
};

function calculatePerformance() {
    let average = (this.taskScore + this.attendanceScore + this.projectScore) / 3;

    console.log(this.name, "Performance:", average.toFixed(2));
}

calculatePerformance.call(employee1);

calculatePerformance.apply(employee2);

const employeePerformance = calculatePerformance.bind(employee3);

employeePerformance();
employeePerformance();

function displayEmployeeName() {
    console.log("Employee Name:", this.name);
}

displayEmployeeName.call(employee1);
displayEmployeeName.call(employee2);
displayEmployeeName.call(employee3);
