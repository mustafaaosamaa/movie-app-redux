import React from 'react';
import { Link } from 'react-router-dom';

const Navbarself = () => {
    return (
        <nav style={styles.nav}>
            <Link style={styles.link} to={'/'}>Home Page</Link>
            <Link style={styles.link} to={'/aboutself'}>About me</Link>
            <Link style={styles.link} to={'/contactself'}>Contact me</Link>
        </nav>
    );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    background: "#222",
    color: "#fff",
    fontSize: "24px"
  },
  link: {
    color: "#fff",
    marginLeft: "15px",
    textDecoration: "none",
    fontSize: "32px"
  }
};

export default Navbarself;
