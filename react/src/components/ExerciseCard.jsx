import { memo } from "react";

const ExerciseCard = memo(function ExerciseCard({ exercise }) {
  const shortDescription =
    exercise.description.length > 140
      ? exercise.description.slice(0, 137).trimEnd() + "…"
      : exercise.description;

  return (
    <article className="exercise-card">
      <div className="exercise-card-top">
        <span className="exercise-category">{exercise.category}</span>
        {exercise.equipment.length > 0 && (
          <span className="exercise-equipment">{exercise.equipment[0]}</span>
        )}
      </div>

      <h3>{exercise.name}</h3>
      <p className="exercise-description">{shortDescription}</p>

      {exercise.muscles.length > 0 && (
        <ul className="exercise-muscles" aria-label="Target muscles">
          {exercise.muscles.slice(0, 3).map((muscle) => (
            <li key={muscle}>{muscle}</li>
          ))}
        </ul>
      )}
    </article>
  );
});

export default ExerciseCard;
