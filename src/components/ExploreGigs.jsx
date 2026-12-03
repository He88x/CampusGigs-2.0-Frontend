
import { useState } from "react";
import GigCard from "./GigCard";
import "./ExploreGigs.css";

const gigs = [
  {
    id: 1,
    title: "Design a business flyer",
    description: "Create a promotional flyer for a small business.",
    category: "Design",
    budget: "₦15,000",
    icon: "✳",
    color: "mint",
  },
  {
    id: 2,
    title: "Build a landing page",
    description: "Create a responsive landing page for a new business.",
    category: "Technology",
    budget: "₦30,000",
    icon: "</>",
    color: "amber",
  },
  {
    id: 3,
    title: "Write blog articles",
    description: "Write clear, engaging articles for a student-focused blog.",
    category: "Writing",
    budget: "₦10,000",
    icon: "✎",
    color: "sand",
  },
  {
    id: 4,
    title: "Tutor a secondary school student",
    description: "Help a student understand mathematics and solve problems.",
    category: "Tutoring",
    budget: "₦8,000",
    icon: "▤",
    color: "mint",
  },
];

const categories = [
  "All gigs",
  "Design",
  "Technology",
  "Writing",
  "Tutoring",
];

function ExploreGigs({ searchTerm = "" }) {
  const [activeCategory, setActiveCategory] = useState("All gigs");

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredGigs = gigs.filter((gig) => {
    const matchesCategory =
      activeCategory === "All gigs" ||
      gig.category === activeCategory;

    const searchableText = [
      gig.title,
      gig.description,
      gig.category,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="explore-section" id="explore">
      <div className="explore-heading">
        <div>
          <span className="section-label">
            FIND YOUR NEXT OPPORTUNITY
          </span>

          <h2>Explore gigs</h2>

          <p>Opportunities to earn, learn and grow.</p>
        </div>

        <span className="gig-count">
          {filteredGigs.length}{" "}
          {filteredGigs.length === 1
            ? "opportunity"
            : "opportunities"}
        </span>
      </div>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category
                ? "category-button active"
                : "category-button"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gig-grid">
        {filteredGigs.length > 0 ? (
          filteredGigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))
        ) : (
          <p className="no-gigs-message">
            No gigs match your search. Try another keyword or select a
            different category.
          </p>
        )}
      </div>
    </section>
  );
}

export default ExploreGigs;
