


type AncestorProps = {
    dial: string
}

function GreatGrandChild({dial} : AncestorProps) {

    return (
        <>
            Finally message is reached to Great Grand child: {dial}
        </>
    )



}

export default GreatGrandChild