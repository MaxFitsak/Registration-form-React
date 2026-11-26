import { type RegistrationFormData } from '../types/form';

export function validateRegistrationForm(data: RegistrationFormData): string[] {
  const errors: string[] = [];

  if (
    !data.login.trim() ||
    !data.password ||
    !data.confirmPassword ||
    !data.fullName.trim() ||
    !data.gender ||
    data.specializations.length === 0 ||
    !data.position
  ) {
    errors.push('Усі елементи форми мають бути заповнені.');
  }

  if (data.password && (data.password.length < 3 || data.password.length > 10)) {
    errors.push('Довжина пароля має бути від 3 до 10 символів.');
  }

  if (data.password && data.confirmPassword && data.password !== data.confirmPassword) {
    errors.push('Пароль і підтвердження повинні збігатися.');
  }

  return errors;
}