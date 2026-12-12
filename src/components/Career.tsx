import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Systems Engineer</h4>
                <h5>Tata Consultancy Services</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Built ICICI iMobile Pay transaction systems, with +30% UPI/bill-pay
              throughput and 60% fewer failed UPI transactions with Resilience4j.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer II</h4>
                <h5>Backbase</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Modernized digital banking for a Top 5 Philippine bank, with +40%
              API throughput, $30k AKS savings, and +30% onboarding completion.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Software Engineer</h4>
                <h5>OpenText</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Shipping PPM SaaS with production RAG triage, spec-driven AI
              delivery, and staffing, finance, and baseline workflow upgrades.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
