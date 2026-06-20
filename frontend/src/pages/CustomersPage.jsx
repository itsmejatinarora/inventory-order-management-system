import { useEffect, useState } from "react";
import api from "../services/api";

function CustomersPage() {

    const [customers, setCustomers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: ""
    });

    useEffect(() => {

        fetchCustomers();

    }, []);

    const fetchCustomers = async () => {

        try {

            setLoading(true);

            const response = await api.get("/customers");

            setCustomers(response.data);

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

            await api.post(
                "/customers",
                formData
            );

            setMessage(
                "Customer added successfully"
            );

            setFormData({
                full_name: "",
                email: "",
                phone: ""
            });

            fetchCustomers();

        }
        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Something went wrong"
            );

        }

    };

    const deleteCustomer = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this customer?"
        );

        if (!confirmDelete)
            return;

        try {

            await api.delete(
                `/customers/${id}`
            );

            setMessage(
                "Customer deleted successfully"
            );

            fetchCustomers();

        }
        catch (error) {

            console.error(error);

        }

    };

    const filteredCustomers =
        customers.filter(customer =>
            customer.full_name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    return (

        <div className="container mt-4">

            <h1 className="mb-4">

                Customer Management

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

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Full Name"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                type="email"
                                placeholder="Email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3">

                            <button
                                className="btn btn-success w-100"
                            >

                                Add Customer

                            </button>

                        </div>

                    </div>

                </form>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search customers..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            {
                loading &&

                <div className="alert alert-info">

                    Loading Customers...

                </div>
            }

            <div className="table-responsive">

                <table className="table table-striped table-hover">

                    <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        filteredCustomers.length === 0 ?

                            <tr>

                                <td
                                    colSpan="5"
                                    className="text-center"
                                >

                                    No customers found

                                </td>

                            </tr>

                            :

                            filteredCustomers.map(customer => (

                                <tr key={customer.id}>

                                    <td>

                                        {customer.id}

                                    </td>

                                    <td>

                                        {customer.full_name}

                                    </td>

                                    <td>

                                        {customer.email}

                                    </td>

                                    <td>

                                        {customer.phone}

                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() =>
                                                deleteCustomer(customer.id)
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

export default CustomersPage;