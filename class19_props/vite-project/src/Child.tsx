import "./Child.css"

type AddressType = {
    city: string;
    state: string;
    country: string
}
type ChildProps = {
   skills: string[]
   address: AddressType
}

function Child(props : ChildProps) {

    return (
        <>
          <div className="student">
            {props.skills.map((skill) => (
                <p>My skill is: {skill}</p>
            ))}
            City is: {props.address.city} <br />
            State is: {props.address.state} <br />
            Country is: {props.address.country} <br />
          </div>
        </>
    )

}


export default Child