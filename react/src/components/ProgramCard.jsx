import { memo } from "react";
import { Link } from "react-router-dom";

const ProgramCard = memo(function ProgramCard({ program }) {
  return (
    <Link to={"/programs/" + program.slug} className="program-card">
      <div className="program-image">
        <img
          src={program.image}
          alt={program.alt}
          className="image-banner"
          loading="lazy"
        />
      </div>
      <div className="program-content">
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <span className="program-btn">Explore Program →</span>
      </div>
    </Link>
  );
});

export default ProgramCard;
