import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import HomePage from "./component/Homepage";
import JobForm from "./component/jobform";
import JobDetails from "./component/jobdetails";
import "./App.css"; // import CSS

function App() {
  return (
    <div className="app-wrapper">
      <BrowserRouter>
        <div className="container-box">
          {/* Navbar */}
          <nav className="navbar">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/jobform" className="nav-link">Job Form</Link>
            <Link to="/jobdetails" className="nav-link">Job Details</Link>
          </nav>

          {/* Routes */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jobform" element={<JobForm />} />
            <Route path="/jobdetails" element={<JobDetails />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
