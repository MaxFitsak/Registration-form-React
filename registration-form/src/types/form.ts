export type Gender = '' | 'Ч' | 'Ж';

export interface RegistrationFormData {
  login: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  gender: Gender;
  specializations: string[];
  position: string;
}

export const SPECIALIZATIONS = ['Дизайн', 'Програмування', 'Адміністрування'];

export const POSITIONS = [
  'Директор',
  'Заступник директора',
  'Керівник проєкту',
  'Начальник відділу',
  'Програміст',
  'Дизайнер',
  'Консультант',
  'Службовець',
];

export const INITIAL_FORM_STATE: RegistrationFormData = {
  login: '',
  password: '',
  confirmPassword: '',
  fullName: '',
  gender: '',
  specializations: [],
  position: '',
};