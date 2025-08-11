interface DateInputProps {
  id: string;
  label: string;
  value?: string;
  onChange: (value: string) => void;
}

const DateInput = ({ id, label, value, onChange }: DateInputProps) => {
  return (
    <label htmlFor={id}>
      {label}
      <input
        type="date"
        id={id}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
};

export default DateInput;
