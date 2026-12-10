import { useState } from "react";

// Short, consistent messages instead of the browser's long default ones.
function getErrorMessage(input) {
  const { validity } = input;
  if (validity.valid) return "";
  if (validity.valueMissing) return "(This field is required)";
  if (validity.typeMismatch && input.type === "email")
    return "(Enter a valid email)";
  if (validity.typeMismatch && input.type === "url")
    return "(Enter a valid URL)";
  if (validity.tooShort) return `(Must be at least ${input.minLength} characters)`;
  if (validity.tooLong) return `(Must be at most ${input.maxLength} characters)`;
  return "(Invalid value)";
}

export default function useForm(defaultValues, initialValid = false) {
  const [values, setValues] = useState(defaultValues);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(initialValid);

  const handleChange = (evt) => {
    const { value, name, form } = evt.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: getErrorMessage(evt.target) });
    // Uses the browser's built-in checks (required, type="email"/"url",
    // minLength, maxLength) on every input in the form.
    setIsValid(form ? form.checkValidity() : false);
  };

  const handleReset = () => {
    setValues(defaultValues);
    setErrors({});
    setIsValid(initialValid);
  };

  return { values, errors, handleChange, handleReset, setValues, isValid };
}
