const Input = ({ 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  name,
  label,
  required = false
}) => {
  return (
    <div>
      {label && <label className="input-label">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        className="input-field"
        required={required}
      />
    </div>
  );
};

export default Input;