import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <div className="top-banner">
        <h5>Free Delivery Available for billing above 500/-</h5>
      </div>
      <nav className="nav1">
        <h1>TownBasket 🛍️</h1>
      </nav>
      <div className="container-fluid py-2">
        <div className="row">
          <div className="col-12 col-md-3 col-lg-2">
            <nav className="side-nav sticky-md-top" aria-label="Main navigation">
              <ul className="side-nav-list">
                <li className="nav-item">
                  <Link to="/" className="btn btn-primary w-100">Shopping Page</Link>
                </li>
                <li className="nav-item">
                  <Link to="/cart" className="btn btn-primary w-100">Cart Page</Link>
                </li>
                <li className="nav-item">
                  <Link to="/myorders" className="btn btn-primary w-100">My Orders</Link>
                </li>
                <li className="nav-item">
                  <Link to="/login" className="btn btn-primary w-100">Login</Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="col-12 col-md-9 col-lg-10">
            <Outlet />
          </div>
        </div>
      </div>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-details">
            <div className="footer-item">
              <h5>Email</h5>
              <p>
                <a href="mailto:townbasket@gmail.com" className="text-decoration-none text-dark">
                  townbasket@gmail.com
                </a>
              </p>
            </div>
            <div className="footer-item">
              <h5>Phone</h5>
              <p>
                <a href="tel:8074442868" className="text-decoration-none text-dark">
                  8074442868
                </a>
              </p>
            </div>
            <div className="footer-item">
              <h5>Address</h5>
              <p>Main Road, Musunuru, Kavali, Nellore</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}