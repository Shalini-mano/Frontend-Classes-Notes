let user = {
    id: 1, 
    name: "venkat",
    address: {
        city: "bangalore",
        state: "KA"
    },
    skills: ["HTML", "CSS"]
}

console.log(user);

// updatre the address, skills with modifying the original object

let updatedUser = {
    ...user, //existing object
    address: {
        ...user.address,
        city: "chennai"
    },
    skills: [
        ...user.skills,
        "javascript"
    ]
};

console.log(updatedUser);




let training = {
    title: "Javascript training",
    
    trainer: {
        name: "venkat",
        expereince: 5,
    },

    students: [
        "ram",
        "ravi"
    ]
};

let updatedTraining = {
    ...training,
    trainer: {
        ...training.trainer,
        expereince: 10
    },
    students: [
        ...training.students,
        "david"
    ]
}

console.log(updatedTraining)



let userStats = {
    totalUsers: 5000
}

let salesStats = {
    totalSales: 10000
}

let reveneuStats = {
    revenue: 500000
}

let dashboard = {
    ...userStats,
    ...salesStats,
    ...reveneuStats
}

console.log(dashboard)