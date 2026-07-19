





function OrderDetails({order}) {

    return (
        <div>
            <h2>Order Details</h2>

            <p>Order Id: {order.orderId}</p>
            <p>Customer: {order.customer}</p>
            <p>Product: {order.product}</p>
            <p>Price: {order.price}</p>
            <p>Status: {order.status}</p>
        </div>
    )

}

export default OrderDetails