
import '../App.css'

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-7">
              <span className="hero-badge">
                Your Career Starts Here
              </span>

              <h1 className="hero-title">
                Discover Opportunities.
                <span> Build Your Future.</span>
              </h1>

              <p className="hero-description">
                Explore internships, hackathons, workshops and
                exciting opportunities. Find the right path for
                your skills and career goals.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <a href="/opportunities" className="btn btn-primary btn-lg">
                  Explore Opportunities →
                </a>

                <a href="/register" className="btn btn-outline-primary btn-lg">
                  Join Now
                </a>
              </div>
            </div>

            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="hero-card">
                <div className="hero-icon">🚀</div>

                <h3>Find Your Next Opportunity</h3>

                <p>
                  Let intelligent recommendations connect your
                  skills with opportunities.
                </p>

                <div className="hero-card-stats">
                  <div>
                    <h4>01</h4>
                    <small>Discover</small>
                  </div>

                  <div>
                    <h4>02</h4>
                    <small>Apply</small>
                  </div>

                  <div>
                    <h4>03</h4>
                    <small>Grow</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container text-center">

          <h2>Everything You Need in One Place</h2>

          <p className="text-secondary">
            Your gateway to learning, exploring and growing.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">💼</div>
                <h4>Internships</h4>
                <p>
                  Discover internships that match your career interests.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h4>Hackathons</h4>
                <p>
                  Explore internships, hackathons and workshops to build your skills and gain practical experience.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">🤖</div>
                <h4>AI Recommendations</h4>
                <p>
                  Find opportunities based on your skills and interests.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container text-center">
          <h4>CampusConnect</h4>
          <p>Discover opportunities. Build your future.</p>
          <small>© 2026 CampusConnect. All rights reserved.</small>
        </div>
      </footer>
    </>
  )
}

export default Home
