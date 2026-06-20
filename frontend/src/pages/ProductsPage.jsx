import { useEffect, useState } from "react";
import api from "../services/api";

function ProductsPage() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        price: "",
        quantity: ""
    });

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            setLoading(true);

            const response = await api.get("/products");

            setProducts(response.data);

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

            const payload = {
                ...formData,
                price: Number(formData.price),
                quantity: Number(formData.quantity)
            };

            if (editingId === null) {

                await api.post("/products", payload);

                setMessage("Product added successfully");

            }
            else {

                await api.put(
                    `/products/${editingId}`,
                    payload
                );

                setMessage("Product updated successfully");

            }

            setEditingId(null);

            setFormData({
                name: "",
                sku: "",
                price: "",
                quantity: ""
            });

            fetchProducts();

        }
        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Something went wrong"
            );

        }

    };

    const editProduct = (product) => {

        setEditingId(product.id);

        setFormData({
            name: product.name,
            sku: product.sku,
            price: product.price,
            quantity: product.quantity
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    const deleteProduct = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this product?"
        );

        if (!confirmDelete)
            return;

        try {

            await api.delete(`/products/${id}`);

            setMessage(
                "Product deleted successfully"
            );

            fetchProducts();

        }
        catch (error) {

            console.error(error);

        }

    };

    const filteredProducts =
        products.filter(product =>
            product.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    return (

        <div className="container mt-4">

            <h1 className="mb-4">

                Product Management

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
                                placeholder="Product Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2">

                            <input
                                className="form-control"
                                placeholder="SKU"
                                name="sku"
                                value={formData.sku}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Quantity"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3">

                            <button
                                className="btn btn-success w-100"
                            >
                                {
                                    editingId === null
                                        ? "Add Product"
                                        : "Update Product"
                                }
                            </button>

                        </div>

                    </div>

                </form>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search products..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            {
                loading &&

                <div className="alert alert-info">

                    Loading Products...

                </div>

            }

            <div className="table-responsive">

                <table className="table table-striped table-hover">

                    <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>SKU</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Actions</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        filteredProducts.length === 0 ?

                            <tr>

                                <td
                                    colSpan="6"
                                    className="text-center"
                                >

                                    No products found

                                </td>

                            </tr>

                            :

                            filteredProducts.map(product => (

                                <tr key={product.id}>

                                    <td>
                                        {product.id}
                                    </td>

                                    <td>
                                        {product.name}
                                    </td>

                                    <td>
                                        {product.sku}
                                    </td>

                                    <td>
                                        ₹ {product.price}
                                    </td>

                                    <td>
                                        {product.quantity}
                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-outline-warning btn-sm me-2"
                                            onClick={() =>
                                                editProduct(product)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() =>
                                                deleteProduct(product.id)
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

export default ProductsPage;