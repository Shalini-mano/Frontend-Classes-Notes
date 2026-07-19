import { memo } from "react"

function AgeBtn({ handleAge }) {
    console.log("5. AgeBtn")

    return (
        <>
            <br></br>
            <button onClick={handleAge}>Increment Age</button>
        </>
    )

}

export default memo(AgeBtn)


// memo: when there is a change in the props then those componnes only will be loaded