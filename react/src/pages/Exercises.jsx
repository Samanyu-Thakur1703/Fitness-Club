import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ExerciseCard from "../components/ExerciseCard";
import {
  EXERCISE_CATEGORIES,
  fetchExercises,
} from "../services/exercisesApi";
import "../styles/pages/exercises.css";

export default function Exercises() {
  const [exercises, setExercises] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const controllerRef = useRef(null);

  const loadExercises = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setError("");
    try {
      const items = await fetchExercises({
        limit: 24,
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      setExercises(items);
      setStatus("success");
    } catch (err) {
      if (err?.name === "AbortError" || controller.signal.aborted) return;
      setError(
        err?.message || "Failed to load exercises. Please try again later.",
      );
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadExercises();
    return () => controllerRef.current?.abort();
  }, [loadExercises]);

  const clearFilters = useCallback(() => {
    setSearch("");
    setSelectedCategory("All");
  }, []);

  const filteredExercises = useMemo(() => {
    const query = search.trim().toLowerCase();
    return exercises.filter((exercise) => {
      const matchesCategory =
        selectedCategory === "All" ||
        exercise.category.toLowerCase() === selectedCategory.toLowerCase();
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        exercise.name.toLowerCase().includes(query) ||
        exercise.description.toLowerCase().includes(query) ||
        exercise.muscles.some((m) => m.toLowerCase().includes(query))
      );
    });
  }, [exercises, search, selectedCategory]);

  return (
    <main className="exercises-page">
      <section className="exercises-hero">
        <div className="exercises-hero-inner">
          <span className="exercises-badge">LIVE WORKOUT DATABASE</span>
          <h1>EXERCISE LIBRARY</h1>
          <p>
            Browse real strength and conditioning movements powered by the Wger
            REST API. Filter by muscle group or search by keyword.
          </p>
        </div>
      </section>

      <section className="exercises-content">
        <div className="exercises-controls">
          <div className="exercises-search-wrap">
            <label htmlFor="exerciseSearch" className="sr-only">
              Search exercises
            </label>
            <input
              id="exerciseSearch"
              type="search"
              className="exercises-search"
              placeholder="Search exercises, muscles, or movements…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div
            className="exercises-categories"
            role="group"
            aria-label="Filter by category"
          >
            {EXERCISE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  "category-chip" +
                  (selectedCategory === category ? " active" : "")
                }
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {status === "loading" && (
          <div className="exercises-state" role="status" aria-live="polite">
            <div className="exercises-spinner" aria-hidden="true"></div>
            <h2>Loading live exercises…</h2>
            <p>Fetching movement data from the Wger fitness REST API.</p>
          </div>
        )}

        {status === "error" && (
          <div className="exercises-state exercises-error" role="alert">
            <h2>Unable to load exercises</h2>
            <p>{error}</p>
            <button
              type="button"
              className="exercises-action-btn"
              onClick={loadExercises}
            >
              Retry
            </button>
          </div>
        )}

        {status === "success" && filteredExercises.length === 0 && (
          <div className="exercises-state exercises-empty" role="status">
            <h2>No exercises found</h2>
            <p>
              {exercises.length === 0
                ? "The API returned no exercises right now."
                : "No movements matched your current search or category filter."}
            </p>
            <button
              type="button"
              className="exercises-action-btn"
              onClick={exercises.length === 0 ? loadExercises : clearFilters}
            >
              {exercises.length === 0 ? "Refresh" : "Reset Filters"}
            </button>
          </div>
        )}

        {status === "success" && filteredExercises.length > 0 && (
          <>
            <p className="exercises-count">
              Showing <strong>{filteredExercises.length}</strong> of{" "}
              <strong>{exercises.length}</strong> exercises
            </p>
            <div className="exercises-grid">
              {filteredExercises.map((exercise) => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
