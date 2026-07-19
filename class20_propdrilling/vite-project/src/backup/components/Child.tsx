import GrandChild from "./GrandChild"

type AncestorProps = {
    dial: string
}

function Child({dial} : AncestorProps) {

    return (
        <h1>
            <GrandChild dial = {dial} />
        </h1>
    )


}

export default Child