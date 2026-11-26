import './SpecializationGroup.css';

interface SpecializationGroupProps {
  options: string[];
  selected: string[];
  onToggle: (spec: string) => void;
}

export function SpecializationGroup({
  options,
  selected,
  onToggle,
}: SpecializationGroupProps) {
  return (
    <div className="spec-field">
      <span className="spec-field__label">Спеціалізація:</span>
      <div className="spec-field__list">
        {options.map((spec) => (
          <label key={spec} className="spec-field__option">
            <input
              type="checkbox"
              checked={selected.includes(spec)}
              onChange={() => onToggle(spec)}
            />
            {spec}
          </label>
        ))}
      </div>
    </div>
  );
}