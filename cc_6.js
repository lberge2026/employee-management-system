class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe() {
        return `${super.describe()} They manage a team of ${this.teamSize} people.`;
    }
}

const emp1 = new Employee('Alice', 'Engineering');
const emp2 = new Employee('Charlie', 'Marketing');
const emp3 = new Employee('David', 'Sales');

const mgr1 = new Manager('Bob', 'Engineering', 5);
const mgr2 = new Manager('Tim', 'Marketing', 3);
const mgr3 = new Manager('Sara', 'Sales', 4);


