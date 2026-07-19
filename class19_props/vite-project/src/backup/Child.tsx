import "./Child.css"

type ChildProps = {
    name : string
    age: string
    course: string
    isJoined: boolean
}

function Child(props : ChildProps) {

    return (
        <>
          <div className="student">
            <h2>{props.name}</h2>
            <h3>{props.age}</h3>
            <h3>{props.course}</h3>
            <h3>
                {props.isJoined ? "Joined today class" : "Not joined today's class"}
            </h3>
          </div>
        </>
    )

}


export default Child