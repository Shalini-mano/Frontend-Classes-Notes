import GreatGrandChild from "./GreatGrandChild"


type AncestorProps = {
    dial: string
}

function GrandGrandChild({dial} : AncestorProps) {

     return (
        <h1>
            <GreatGrandChild dial = {dial} />
        </h1>
    )





}

export default GrandGrandChild