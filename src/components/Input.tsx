interface InputProps {
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

const Input = ({
  label,
  type = "text",
  value,
  placeholder,
  onChange,
}: InputProps) => {
  return (
    <div>
      <label>{label}</label>
      <br />

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;