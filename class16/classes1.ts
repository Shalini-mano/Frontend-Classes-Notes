// class is the bluePrint for creating the objects..It helps us to group the data(properties) and methods into a single unit..

// class is template that defines the properties and methods that object created from it will have...



const stundent1 = {
    name: "Ram",
    age: 20, 
    city: "bangalore",

    // function to display the student details
    displayInfo: function() {
        console.log("Student name:", this.name);
        console.log("Studenta age:", this.age);
        console.log("Student city:", this.city)
    }
}

stundent1.displayInfo();


const stundent2 = {
    name: "Venkat",
    age: 20, 
    city: "Chennai",

    // function to display the student details
    displayInfo: function() {
        console.log("Student name:", this.name);
        console.log("Studenta age:", this.age);
        console.log("Student city:", this.city)
    }
}

stundent2.displayInfo();



const customer1 = {
    name: "venkat",
    city: "bangalore",

    billDetails: function() {
        console.log(`${this.name} and from city ${this.city}`)
    }
}

customer1.billDetails()