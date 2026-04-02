import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

import Home from './Home';
import About from './About';
import Contact from './Contact';
import Services from './Services';
import Login from './Login';
import Admin from './Admin';
import AdminDashboard from './AdminDashboard';
import Register from './Register';
import UserDashboard from './UserDashboard';
import TransferMoney from './TransferMoney';
import ViewTransaction from "./ViewTransaction";
import Deposit from './Deposit';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Bank from './Images/bank.png';

import 'bootstrap/dist/css/bootstrap.min.css';

function AppContent() {
  const location = useLocation();

  // Hide navbar on login/admin pages
  const hideNavbar = [
    "/login",
    "/register",
    "/admin",
    "/userdashboard",
    "/admindashboard",
    "/transfer",
    "/view-transaction",
    "/deposit"
  ].includes(location.pathname);

  return (
    <>
      {!hideNavbar && (
        <Navbar expand="lg" className="nav">
          <Container>
            <Navbar.Brand className='brand-logo'>
              <img src={Bank} alt='Bank' className="logo" /> MyBank
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/">HOME</Nav.Link>
                <Nav.Link as={Link} to="/about">ABOUT</Nav.Link>
                <Nav.Link as={Link} to="/services">SERVICES</Nav.Link>
                <Nav.Link as={Link} to="/contact">CONTACT</Nav.Link>
                <Nav.Link as={Link} to="/login">LOGIN</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
        <Route path='/transfer' element={<TransferMoney />} />
        <Route path="/view-transaction" element={<ViewTransaction />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;