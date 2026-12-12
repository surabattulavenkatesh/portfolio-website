import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Senior Applied AI Engineer with 6+ years building scalable full-stack
          systems across fintech, digital banking, and enterprise SaaS. I ship
          Java, Spring Boot, and React products, plus production RAG apps and
          multi-agent systems.
        </p>
        <div className="about-certs">
          <h3 className="title">Certifications</h3>
          <p>
            Oracle Certified Professional, Java SE 11. CKAD (Certified
            Kubernetes Application Developer). DeepLearning.AI.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
