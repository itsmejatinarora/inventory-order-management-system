import { Link, useLocation } from "react-router-dom";

function Navbar() {

    const location = useLocation();

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    Inventory System
                </Link>

                <div className="navbar-nav ms-auto">

                    <Link
                        className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                        to="/"
                    >
                        Dashboard
                    </Link>

                    <Link
                        className={`nav-link ${location.pathname === "/products" ? "active" : ""}`}
                        to="/products"
                    >
                        Products
                    </Link>

                    <Link
                        className={`nav-link ${location.pathname === "/customers" ? "active" : ""}`}
                        to="/customers"
                    >
                        Customers
                    </Link>

                    <Link
                        className={`nav-link ${location.pathname === "/orders" ? "active" : ""}`}
                        to="/orders"
                    >
                        Orders
                    </Link>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;