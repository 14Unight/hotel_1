import { forwardRef, useState } from 'react';
import styles from './Input.module.css';

/**
 * Input Component - Custom input with floating label and validation
 * Supports custom error messages and smooth animations
 */
const Input = forwardRef(({
  label,
  type = 'text',
  error,
  success,
  icon,
  className = '',
  ...props
}, ref) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleFocus = () => setFocused(true);
  const handleBlur = (e) => {
    setFocused(false);
    setHasValue(e.target.value.length > 0);
  };
  const handleChange = (e) => {
    setHasValue(e.target.value.length > 0);
    if (props.onChange) props.onChange(e);
  };

  const inputClasses = [
    styles.input,
    error ? styles.error : '',
    success ? styles.success : '',
    focused ? styles.focused : '',
    hasValue ? styles.filled : '',
    className,
  ].filter(Boolean).join(' ');

  const labelClasses = [
    styles.label,
    focused || hasValue ? styles.labelFloating : '',
    error ? styles.labelError : '',
    success ? styles.labelSuccess : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <input
          ref={ref}
          type={type}
          className={inputClasses}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          {...props}
        />
        <label className={labelClasses}>{label}</label>
        {success && !error && (
          <span className={styles.validationIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
        )}
      </div>
      {error && (
        <span className={styles.errorMessage}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
