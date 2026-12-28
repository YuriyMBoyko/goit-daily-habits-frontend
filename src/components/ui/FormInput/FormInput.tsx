import { InputHTMLAttributes } from 'react';
import { Field, ErrorMessage } from 'formik';
import css from './FormInput.module.css';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  fieldName: string;
  error?: string;
}

export default function FormInput({ label, fieldName, error, id, className, ...props }: FormInputProps) {
  const inputId = id || props.name;

  return (
    <div className={css.wrapper}>
      <label htmlFor={inputId} className={css.label}>
        {label}
      </label>
      <Field
        id={inputId}
        name={fieldName}
        className={`${css.input} ${error ? css.input_error : ''} ${className || ''}`}
        {...props}
      />
      <ErrorMessage 
        name={fieldName}
        component="span"
        className={css.error_message}
      />
      {/* {error && <span className={css.error_message}>{error}</span>} */}
    </div>
  );
}