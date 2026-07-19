class Employee {
    // property to store the employee name
    name: string;

    // property to store the city, state, country
    city: string;
    state: string;
    country: string;


    // constructor runs automatically when the object is created
    constructor(name: string, city: string, state: string, country:string) {
        this.city = city;
        this.country = country;
        this.state = state;
        this.name = name
    }

    // method that shares by all employees
    displayInfo() :void {
        console.log("Employee name", this.name);
        console.log("Employee city", this.city);
        console.log("Employee state", this.state);
        console.log("Employee country", this.country)
    }
}

// emp1
const employee1 = new Employee("ram", "bangalore", "KA", "india");
employee1.displayInfo();

const employee2 = new Employee("Venkat", "bangalore", "KA", "india");
employee2.displayInfo()

