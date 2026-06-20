import { useEffect, useState } from "react";
import api from "../services/api";

function DashboardPage() {

    const [dashboard, setDashboard] = useState({
        total_products: 0,
        total_customers: 0,
        total_orders: 0,
        low_stock_products: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const response = await api.get("/dashboard");

            setDashboard(response.data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="container mt-4">

                <div className="alert alert-info">

                    Loading Dashboard...

                </div>

            </div>

        );

    }

    return (

        <div className="container mt-4">

            <h1 className="mb-4 fw-bold">

                Dashboard

            </h1>

            <div className="row g-4">

                <div className="col-md-3">

                    <div className="card bg-primary text-white shadow">

                        <div className="card-body text-center">

                            <h5>

                                Total Products

                            </h5>

                            <h2 className="display-5">

                                {dashboard.total_products}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card bg-success text-white shadow">

                        <div className="card-body text-center">

                            <h5>

                                Total Customers

                            </h5>

                            <h2 className="display-5">

                                {dashboard.total_customers}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card bg-warning text-dark shadow">

                        <div className="card-body text-center">

                            <h5>

                                Total Orders

                            </h5>

                            <h2 className="display-5">

                                {dashboard.total_orders}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card bg-danger text-white shadow">

                        <div className="card-body text-center">

                            <h5>

                                Low Stock Products

                            </h5>

                            <h2 className="display-5">

                                {dashboard.low_stock_products}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default DashboardPage;