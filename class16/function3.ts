// login validation 
function login(username: string, password: string) : boolean {

    if(username === "admin" && password === "welcome1234") {
        return true
    }

    return false
}

console.log(login("admin", "welcome1234"));


// cal the final product after the discount

function calCulateDiscount(price: number, discountPercentage: number): number {

    const discountAmount = 
        (price * discountPercentage) / 100;
    
    return price - discountAmount;

};

const finalPrice = calCulateDiscount(50000, 10);

console.log(finalPrice)



// api response function 

interface User {
    id: number, 
    name: string
}

function getUserResponse (user: User): object {
    return {
        success: true, 
        data: user, 
        messsage: "User fetched successfully"
    }
}

console.log(getUserResponse({
    id: 1, 
    name: "Ram"
}))



type Role = "ADMIN" | "USER";

function hasAccess( role: Role) :boolean {
    return role === "ADMIN"
}

console.log(hasAccess("ADMIN"));

console.log(hasAccess("USER"))