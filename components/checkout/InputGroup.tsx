import type { ChangeEvent, KeyboardEvent } from "react";

type InputProp = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error: string | null;
  placeholder: string;
  onKeyUp: (name: string, value: string) => void;
};

const InputGroup = ({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  onKeyUp,
}: InputProp) => {
  return (
    <fieldset>
      <div>
        <label className={`${error ? "error" : ""}`} htmlFor={name}>
          {label}
        </label>
        <small>{error && error}</small>
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        name={name}
        className={`${error ? "error" : ""}`}
        // @ts-ignore
        onKeyUp={(e) => onKeyUp(e.target.name, e.target.value)}
      />
    </fieldset>
  );
};

export default InputGroup;
