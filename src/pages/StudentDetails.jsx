import { Link } from "react-router-dom";

function StudentDetails() {
  return (
    <div className="page-container">

      <nav className="navbar">
        <h2>Scholarship Finder</h2>
        <Link to="/">Home</Link>
      </nav>

      <div className="form-container">

        <h1>Student Details</h1>

        <p>Enter your details to find suitable scholarships.</p>

        <form>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Course</label>
          <select>
            <option value="">Select your course</option>
            <option>B.E / B.Tech</option>
            <option>B.Sc</option>
            <option>B.Com</option>
            <option>B.A</option>
            <option>Other</option>
          </select>

          <label>Year of Study</label>
          <select>
            <option value="">Select year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

          <label>Annual Family Income</label>
          <input
            type="number"
            placeholder="Enter annual family income"
          />

          <label>Percentage / CGPA</label>
          <input
            type="number"
            placeholder="Enter your percentage or CGPA"
          />

          <Link to="/results" className="primary-btn">
            Find My Scholarships
          </Link>

        </form>

      </div>
    </div>
  );
}

export default StudentDetails;