import { useEffect, useState } from "react";
import api from "../services/api";

function OrdersPage() {

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        customer_id: "",
        product_id: "",
        quantity: ""
    });

    useEffect(() => {

        fetchCustomers();
        fetchProducts();
        fetchOrders();

    }, []);

    const fetchCustomers = async () => {

        try {

            const response = await api.get("/customers");

            setCustomers(response.data);

        }
        catch (error) {

            console.error(error);

        }

    };

    const fetchProducts = async () => {

        try {

            const response = await api.get("/products");

            setProducts(response.data);

        }
        catch (error) {

            console.error(error);

        }

    };

    const fetchOrders = async () => {

        try {

            setLoading(true);

            const response = await api.get("/orders");

            setOrders(response.data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/orders", {

                customer_id: Number(formData.customer_id),

                items: [
                    {
                        product_id: Number(formData.product_id),
                        quantity: Number(formData.quantity)
                    }
                ]

            });

            setMessage("Order created successfully");

            setFormData({
                customer_id: "",
                product_id: "",
                quantity: ""
            });

            fetchOrders();
            fetchProducts();

        }
        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Something went wrong"
            );

        }

    };

    const deleteOrder = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this order?"
        );

        if (!confirmDelete)
            return;

        try {

            await api.delete(`/orders/${id}`);

            setMessage("Order deleted successfully");

            fetchOrders();

        }
        catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="container mt-4">

            <h1 className="mb-4">

                Order Management

            </h1>

            {
                message &&

                <div className="alert alert-success">

                    {message}

                </div>
            }

            <div className="card p-4 mb-4">

                <form onSubmit={handleSubmit}>

                    <div className="row g-3">

                        <div className="col-md-4">

                            <select
                                className="form-select"
                                name="customer_id"
                                value={formData.customer_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Customer
                                </option>

                                {
                                    customers.map(customer => (

                                        <option
                                            key={customer.id}
                                            value={customer.id}
                                        >
                                            {customer.full_name}
                                        </option>

                                    ))
                                }

                            </select>

                        </div>

                        <div className="col-md-4">

                            <select
                                className="form-select"
                                name="product_id"
                                value={formData.product_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Product
                                </option>

                                {
                                    products.map(product => (

                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.name}
                                            {" "}
                                            (Stock:
                                            {" "}
                                            {product.quantity})
                                        </option>

                                    ))
                                }

                            </select>

                        </div>

                        <div className="col-md-2">

                            <input
                                className="form-control"
                                type="number"
                                min="1"
                                placeholder="Quantity"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-success w-100"
                            >

                                Create Order

                            </button>

                        </div>

                    </div>

                </form>

            </div>

            {
                loading &&

                <div className="alert alert-info">

                    Loading Orders...

                </div>
            }

            <div className="table-responsive">

                <table className="table table-striped table-hover">

                    <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Customer ID</th>
                        <th>Total Amount</th>
                        <th>Items</th>
                        <th>Actions</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        orders.length === 0 ?

                            <tr>

                                <td
                                    colSpan="5"
                                    className="text-center"
                                >

                                    No orders found

                                </td>

                            </tr>

                            :

                            orders.map(order => (

                                <tr key={order.id}>

                                    <td>

                                        {order.id}

                                    </td>

                                    <td>

                                        {order.customer_id}

                                    </td>

                                    <td>

                                        ₹ {order.total_amount}

                                    </td>

                                    <td>

                                        {
                                            order.order_items.map(item => (

                                                <div
                                                    key={item.product_id}
                                                    className="border rounded p-2 mb-2 bg-light"
                                                >

                                                    <div>

                                                        <strong>
                                                            Product ID:
                                                        </strong>
                                                        {" "}
                                                        {item.product_id}

                                                    </div>

                                                    <div>

                                                        <strong>
                                                            Quantity:
                                                        </strong>
                                                        {" "}
                                                        {item.quantity}

                                                    </div>

                                                    <div>

                                                        <strong>
                                                            Price:
                                                        </strong>
                                                        {" "}
                                                        ₹ {item.price}

                                                    </div>

                                                </div>

                                            ))
                                        }

                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() =>
                                                deleteOrder(order.id)
                                            }
                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))
                    }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default OrdersPage;