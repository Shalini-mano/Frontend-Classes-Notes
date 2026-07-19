// readonly properties: value cannot be changed adter it is initilized
//once the value is assigned, ts will not allow to modify the readonly properties 


type Aadhar = {
    readonly aadharID: number;
    address: string
}

const citizen: Aadhar = {
    aadharID: 587485474185,
    address: 'bangalore'
}

console.log(citizen)
// citizen.aadharID = 987485747;
citizen.address = "bangalore, bellandur 560103"
console.log(citizen)