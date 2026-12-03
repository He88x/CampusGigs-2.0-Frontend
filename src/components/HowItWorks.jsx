
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover opportunities",
    description:
      "Browse student-friendly gigs that match your interests, skills, and schedule.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Apply for gigs",
    description:
      "Find an opportunity you like and submit your application to the gig poster.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Build your experience",
    description:
      "Gain practical experience, earn money, and grow your portfolio.",
  },
];

function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-heading">
        <span className="section-label">SIMPLE BY DESIGN</span>
        <h2>How CampusGigs works</h2>
        <p>
          From finding your first gig to building real-world skills,
          getting started is simple.
        </p>
      </div>

      <div className="steps-grid">
        {steps.map((step) => (
          <article className="step-card" key={step.number}>
            <div className="step-top">
              <span className="step-number">{step.number}</span>
              <span className="step-icon" aria-hidden="true">
                {step.icon}
              </span>
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;