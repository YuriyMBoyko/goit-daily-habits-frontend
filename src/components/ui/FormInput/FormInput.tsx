import { InputHTMLAttributes } from 'react';
import { Field, ErrorMessage } from 'formik';
import css from './FormInput.module.css';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  ref?: React.Ref<HTMLInputElement>; 
}

export default function FormInput({ label, error, ref, id, name, className, ...props }: FormInputProps) {
  return (
    <div className={css.wrapper}>
      <label htmlFor={id} className={css.label}>
        {label}
      </label>
      <Field
        {...props}
        innerRef={ref}
        id={id}
        name={name}
        className={`${css.input} ${error ? css.input_error : ''} ${className || ''}`}
      />
      {name && (
        <ErrorMessage name={name}>
          {(msg) => <span className={css.error_message}>{msg}</span>}
        </ErrorMessage>
      )}
    </div>
  );
}