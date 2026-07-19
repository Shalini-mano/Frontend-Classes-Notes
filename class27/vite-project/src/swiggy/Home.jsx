import Orders from "./Orders"


function Home({order}) {

    return (
        <div>
            <h2>Home</h2>
            {/* passing the order */}
            <Orders order = {order} />
        </div>
    )

}

export default Home