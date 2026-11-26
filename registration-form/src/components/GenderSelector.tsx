import type { Gender, RegistrationFormData } from '../types/form';
import './GenderSelector.css';

interface GenderSelectorProps {
  value: Gender;
  onChange: (gender: Gender) => void;
}

const GENDERS: Exclude<Gender, ''>[] = ['Ч', 'Ж'];

export function GenderSelector({ value, onChange }: GenderSelectorProps) {
  return (
    <div className="gender-field">
      <span className="gender-field__label">Стать:</span>
      <div className="gender-field__options">
        {GENDERS.map((gender) => (
          <label key={gender} className="gender-field__option">
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={value === gender}
              onChange={() => onChange(gender)}
            />
            {gender}
          </label>
        ))}
      </div>
    </div>
  );
}