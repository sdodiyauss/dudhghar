'use client';

export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  as = 'input',
  rows = 4,
  options = [],
  className = '',
  autoComplete,
  min,
}) {
  const inputId = `field-${name}`;
  const invalidClass = error ? 'is-invalid' : '';

  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="dg-label">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea
          id={inputId}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`dg-textarea ${invalidClass}`}
        />
      ) : as === 'select' ? (
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          className={`dg-select ${invalidClass}`}
        >
          {options.map((opt) => (
            <option key={typeof opt === 'string' ? opt : opt.value} value={typeof opt === 'string' ? opt : opt.value}>
              {typeof opt === 'string' ? opt : opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          min={min}
          className={`dg-input ${invalidClass}`}
        />
      )}
      {error && (
        <span className="dg-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
