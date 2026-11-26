import './PositionSelect.css';

interface PositionSelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export function PositionSelect({
  options,
  value,
  onChange,
}: PositionSelectProps) {
  return (
    <div className="position-field">
      <label className="position-field__label" htmlFor="position">
        Посада:
      </label>
      <select
        id="position"
        className="position-field__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">-------- Оберіть --------</option>
        {options.map((pos) => (
          <option key={pos} value={pos}>
            {pos}
          </option>
        ))}
      </select>
    </div>
  );
}