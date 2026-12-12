import "./styles/TechStack.css";

const skills = [
  { name: "Java", image: "/images/java.webp" },
  { name: "Spring", image: "/images/spring.webp" },
  { name: "Python", image: "/images/python.webp" },
  { name: "React", image: "/images/react2.webp" },
  { name: "TypeScript", image: "/images/typescript.webp" },
  { name: "JavaScript", image: "/images/javascript.webp" },
  { name: "Next.js", image: "/images/next2.webp" },
  { name: "PostgreSQL", image: "/images/postgresql.webp" },
  { name: "MySQL", image: "/images/mysql.webp" },
  { name: "Redis", image: "/images/redis.webp" },
  { name: "Kafka", image: "/images/kafka.webp" },
  { name: "AWS", image: "/images/aws.webp" },
  { name: "Azure", image: "/images/azure.webp" },
  { name: "Docker", image: "/images/docker.webp" },
  { name: "Kubernetes", image: "/images/kubernetes.webp" },
  { name: "Jenkins", image: "/images/jenkins.webp" },
  { name: "LangChain", image: "/images/langchain.webp" },
  { name: "OpenAI", image: "/images/openai.webp" },
];

const TechStack = () => {
  return (
    <div className="techstack">
      <h2>My Techstack</h2>
      <ul className="tech-grid">
        {skills.map((skill) => (
          <li className="tech-item" key={skill.name}>
            <div className="tech-logo">
              <img src={skill.image} alt="" />
            </div>
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TechStack;
