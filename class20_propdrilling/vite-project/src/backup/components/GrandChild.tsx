import GrandGrandChild from "./GrandGrandChild"


type AncestorProps = {
    dial: string
}

function GrandChild({dial} : AncestorProps) {

     return (
        <h1>
            <GrandGrandChild dial = {dial} />
        </h1>
    )



}

export default GrandChild