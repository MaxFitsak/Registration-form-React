import { type RegistrationFormData, POSITIONS, SPECIALIZATIONS } from '../types/form'
import { FormActions } from './FormActions';
import { GenderSelector } from './GenderSelector';
import { PositionSelect } from './PositionSelect';
import { SpecializationGroup } from './SpecializationGroup';
import { TextInputField } from './TextInputField';
import './RegistrationForm.css';

interface RegistrationFormProps {
  formData: RegistrationFormData;
  onChange: (updated: RegistrationFormData) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function RegistrationForm({
  formData,
  onChange,
  onSubmit,
  onReset,
}: RegistrationFormProps) {
  const handleSpecializationToggle = (spec: string) => {
    const exists = formData.specializations.includes(spec);
    const updatedSpecs = exists
      ? formData.specializations.filter((item) => item !== spec)
      : [...formData.specializations, spec];

    onChange({ ...formData, specializations: updatedSpecs });
  };

  return (
    <div className="reg-form">
      <TextInputField
        id="login"
        label="Логін:"
        type="text"
        value={formData.login}
        onChange={(login) => onChange({ ...formData, login })}
      />

      <TextInputField
        id="password"
        label="Пароль:"
        type="password"
        value={formData.password}
        onChange={(password) => onChange({ ...formData, password })}
      />

      <TextInputField
        id="confirmPassword"
        label="Підтвердження:"
        type="password"
        value={formData.confirmPassword}
        onChange={(confirmPassword) => onChange({ ...formData, confirmPassword })}
      />

      <TextInputField
        id="fullName"
        label="Повне ім'я:"
        type="text"
        value={formData.fullName}
        onChange={(fullName) => onChange({ ...formData, fullName })}
      />

      <GenderSelector
        value={formData.gender}
        onChange={(gender) => onChange({ ...formData, gender })}
      />

      <SpecializationGroup
        options={SPECIALIZATIONS}
        selected={formData.specializations}
        onToggle={handleSpecializationToggle}
      />

      <PositionSelect
        options={POSITIONS}
        value={formData.position}
        onChange={(position) => onChange({ ...formData, position })}
      />

      <FormActions onSubmit={onSubmit} onReset={onReset} />
    </div>
  );
}