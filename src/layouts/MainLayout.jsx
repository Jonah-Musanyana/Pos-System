import React from 'react'
import {Link} from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function MainLayout({children}) {
  return (
    <div className="app-wrapper">
      <header>
        <nav className="navbar app-navbar">
          <div className="container d-flex align-items-center gap-3">
            <Link to="/" className="navbar-brand-custom">
              POS System
            </Link>
            <div className="nav-menu">
              <Link to="/pos" className="nav-link-custom">
                Point of Sale
              </Link>
              <Link to="/products" className="nav-link-custom">
                Products
              </Link>
              <Link to="/customers" className="nav-link-custom">
                Customers
              </Link>
              <Link to="/settings" className="nav-link-custom">
                Settings
              </Link>
            </div>
          </div>
        </nav>
      </header>
      <main>
        <div className='container mt-3'>
          {children}
        </div>
        <ToastContainer />
      </main>
    </div>
  )
}

export default MainLayout