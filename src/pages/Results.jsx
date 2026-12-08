import { Link } from "react-router-dom";

function Results() {

  const scholarships = [
    {
      name: "National Scholarship Portal",
      description: "Explore government scholarship schemes for eligible students.",
      eligibility: "Based on academic and financial criteria"
    },
    {
      name: "Merit Scholarship",
      description: "Opportunities for students with good academic performance.",
      eligibility: "Based on academic merit"
    },
    {
      name: "Post Matric Scholarship",
      description: "Financial assistance for eligible students pursuing higher education.",
      eligibility: "Based on scheme-specific criteria"
    }
  ];

  return (
    <div className="page-container">

      <nav className="navbar">
        <h2>Scholarship Finder</h2>
        <Link to="/">Home</Link>
      </nav>

      <section className="results-container">

        <h1>Scholarship Results</h1>

        <p>Explore scholarship opportunities.</p>

        <div className="scholarship-list">

          {scholarships.map((item, index) => (
            <div className="scholarship-card" key={index}>

              <h2>{item.name}</h2>

              <p>{item.description}</p>

              <p>
                <strong>Eligibility:</strong> {item.eligibility}
              </p>

              <button className="secondary-btn">
                View Details
              </button>

            </div>
          ))}

        </div>

        <Link to="/student-details" className="primary-btn">
          Edit Student Details
        </Link>

      </section>
    </div>
  );
}

export default Results;