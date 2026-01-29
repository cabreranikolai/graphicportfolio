import React from 'react';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <header className="header">
                <div className="logo">NIKOLAI<span>CABRERA</span></div>
                <nav className="nav">
                    <a href="#work">Work</a>
                    <a href="#about">About</a>
                    <a href="#contact" className="btn-contact">Let's Talk</a>
                </nav>
            </header>
            <main className="main-content">
                {children}
            </main>
            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Alex Design Portfolio. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
