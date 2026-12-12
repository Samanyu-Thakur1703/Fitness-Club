import { useState } from "react";

// Shared form logic for Login, Register and Contact:
// keeps the field values, a loading flag and an error message.
export function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const reset = () => setValues(initialValues);

  return { values, loading, error, handleChange, handleSubmit, reset };
}
