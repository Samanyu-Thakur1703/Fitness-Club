import { useCallback, useRef, useState } from "react";

// Shared form logic for Login, Register and Contact:
// keeps the field values, a loading flag and an error message.
export function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const onSubmitRef = useRef(onSubmit);
  const initialRef = useRef(initialValues);
  const loadingRef = useRef(false);
  onSubmitRef.current = onSubmit;
  initialRef.current = initialValues;

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (loadingRef.current) return;
      loadingRef.current = true;
      setError("");
      setLoading(true);
      try {
        await onSubmitRef.current(values);
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    },
    [values],
  );

  const reset = useCallback(() => setValues(initialRef.current), []);

  return { values, loading, error, handleChange, handleSubmit, reset };
}
