class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
} //Employee Base Class

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe() {
        return `${super.describe()} They manage a team of ${this.teamSize} people.`;
    }
} //Base class for Manager that extends Employee, adding teamSize and overriding describe method to include team information.

//Added employees and Managers
const emp1 = new Employee('Alice', 'Engineering');
const emp2 = new Employee('Charlie', 'Marketing');
const emp3 = new Employee('David', 'Sales');

const mgr1 = new Manager('Bob', 'Engineering', 5);
const mgr2 = new Manager('Tim', 'Marketing', 3);
const mgr3 = new Manager('Sara', 'Sales', 4);

class Company { //Company Base Class to manage employees and managers
    constructor(name) {
        this.name = name;
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    listEmployees() {
        return this.employees.map(emp => emp.describe()).join('\n');
    }
} 
const myCompany = new Company('Tech Solutions'); //Instance of Company class
myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(emp3);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);
myCompany.addEmployee(mgr3);
//Added employees and managers to the company instance and listed all employees with their descriptions.
console.log(myCompany.listEmployees());


