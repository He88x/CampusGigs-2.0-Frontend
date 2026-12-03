
import "./GigCard.css";

function GigCard({ gig }) {
  return (
    <article className="gig-card">
      <div className="gig-card-top">
        <div className={`gig-icon ${gig.color}`}>
          {gig.icon}
        </div>

        <span className="gig-category">
          {gig.category}
        </span>
      </div>

      <div className="gig-card-content">
        <h3>{gig.title}</h3>
        <p>{gig.description}</p>
      </div>

      <div className="gig-card-bottom">
        <div>
          <span className="budget-label">Budget</span>
          <strong className="gig-budget">{gig.budget}</strong>
        </div>

        <button
          className="gig-details-button"
          type="button"
          aria-label={`View details for ${gig.title}`}
        >
          ↗
        </button>
      </div>
    </article>
  );
}

export default GigCard;
