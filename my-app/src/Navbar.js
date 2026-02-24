import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
          </ul>
          <div className="d-flex">
            <button
              className="btn btn-primary mx-2"
              onClick={() => { props.toggleMode('primary'); }}
            >Blue</button>
            <button
              className="btn btn-danger mx-2"
              onClick={() => { props.toggleMode('danger'); }}
            >Red</button>
            <button
              className="btn btn-warning mx-2"
              onClick={() => { props.toggleMode('warning'); }}
            >Yellow</button>
            <button
              className="btn btn-success mx-2"
              onClick={() => { props.toggleMode('success'); }}
            >Green</button>
            <button
              className="btn btn-light mx-2 rounded"
              onClick={() => { props.toggleMode('white'); }}
            >White</button>
            <button
              className="btn btn-dark mx-2"
              onClick={() => { props.toggleMode('dark'); }}
            >Black</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
