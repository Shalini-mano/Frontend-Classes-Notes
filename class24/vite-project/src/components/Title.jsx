
import { memo } from "react"
function Title() {
    
    console.log("1. Title")



    return (
        <>
        <h1>TITLE OF THE PAGE</h1>
        </>
    )

}

export default memo(Title)


// when we wrap the memo, components with props change will be loaded