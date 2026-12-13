import { useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import "./styles/Work.css";
import WorkImage from "./WorkImage";

const works = [
  {
    title: "Intelligent RAG Triage",
    category: "OpenText",
    tools: "OpenAI, Vector Embeddings, Retrieval Pipelines",
    image: "/images/work-rag-triage.webp",
  },
  {
    title: "Spec-Driven AI Delivery",
    category: "OpenText",
    tools: "OpenSpec, AI Coding Agents, Lint Validation",
    image: "/images/work-spec-ai.webp",
  },
  {
    title: "Digital Banking APIs",
    category: "Backbase",
    tools: "Java, Spring Boot, Redis, Kafka",
    image: "/images/work-banking-ai.webp",
  },
  {
    title: "Cloud Cost Optimization",
    category: "Backbase",
    tools: "Azure AKS, Postgres Pooling, Autoscaling",
    image: "/images/work-cloud-ai.webp",
  },
  {
    title: "Onboarding Experience",
    category: "Backbase",
    tools: "React, Redux, Reusable UI",
    image: "/images/work-onboarding-ai.webp",
  },
  {
    title: "UPI Payment Reliability",
    category: "TCS / ICICI",
    tools: "MySQL, Resilience4j, Idempotent Processing",
    image: "/images/work-upi-ai.webp",
  },
];

const Work = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const goToRef = useRef<(delta: number) => void>(() => {});
  const [index, setIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const maxIndex = works.length - 1;

  const goTo = (delta: number) => {
    const card = trackRef.current?.querySelector(".work-box");
    const width = card?.getBoundingClientRect().width ?? cardWidth;
    if (width > 0) setCardWidth(width);
    setIndex((current) => Math.max(0, Math.min(maxIndex, current + delta)));
  };
  goToRef.current = goTo;

  useEffect(() => {
    const card = trackRef.current?.querySelector(".work-box");
    if (!card) return;
    const measure = () => {
      const width = card.getBoundingClientRect().width;
      if (width > 0) setCardWidth(width);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let startX = 0;
    let startY = 0;
    const onStart = (event: TouchEvent) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    };
    const onEnd = (event: TouchEvent) => {
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
      goToRef.current(dx < 0 ? 1 : -1);
    };
    viewport.addEventListener("touchstart", onStart, { passive: true });
    viewport.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      viewport.removeEventListener("touchstart", onStart);
      viewport.removeEventListener("touchend", onEnd);
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-slider">
          <button
            type="button"
            className="work-arrow work-arrow-left"
            aria-label="Previous project"
            data-cursor="disable"
            disabled={index === 0}
            onClick={() => goTo(-1)}
          >
            <MdChevronLeft />
          </button>
          <div className="work-viewport" ref={viewportRef}>
            <div
              className="work-flex"
              ref={trackRef}
              style={{
                transform: `translateX(-${index * cardWidth}px)`,
              }}
            >
              {works.map((work, workIndex) => (
                <div className="work-box" key={work.title}>
                  <div className="work-info">
                    <div className="work-title">
                      <h3>0{workIndex + 1}</h3>

                      <div>
                        <h4>{work.title}</h4>
                        <p>{work.category}</p>
                      </div>
                    </div>
                    <h4>Tools and features</h4>
                    <p>{work.tools}</p>
                  </div>
                  <WorkImage image={work.image} alt={work.title} />
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="work-arrow work-arrow-right"
            aria-label="Next project"
            data-cursor="disable"
            disabled={index >= maxIndex}
            onClick={() => goTo(1)}
          >
            <MdChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Work;
