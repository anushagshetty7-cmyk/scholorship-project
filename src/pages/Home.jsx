import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">

      <nav className="navbar">
        <h2>Scholarship Finder</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/student-details">Student Details</Link>
          <Link to="/results">Results</Link>
        </div>
      </nav>

      <section className="hero">

        <h1>Find the Right Scholarship for You</h1>

        <p>
          Discover scholarship opportunities based on your
          academic performance, interests and financial needs.
          Make your education journey easier with Scholarship Finder.
        </p>

        <Link to="/student-details" className="primary-btn">
          Find Scholarships
        </Link>

      </section>

    </div>
  );
}

export default Home;