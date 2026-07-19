

// API call will present here, all the component will call this service 


export async function getEmployees(){

    // call api
    const response = await fetch("https://dummyjson.com/users");

    // convert the response to JSON
    const data = await response.json();

    // return the employee array
    return data.users;


}