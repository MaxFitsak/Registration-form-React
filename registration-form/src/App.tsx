import { useState } from 'react';
import { ErrorList } from './components/ErrorList';
import { RegistrationForm } from './components/RegistrationForm';
import { SubmittedTable } from './components/SubmittedTable';
import { INITIAL_FORM_STATE, type RegistrationFormData } from './types/form';
import { validateRegistrationForm } from './utils/validation';
import './App.css';

export function App() {
  const [formData, setFormData] = useState<RegistrationFormData>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<string[]>([]);
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null);

  const handleSubmit = () => {
    const validationErrors = validateRegistrationForm(formData);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors([]);
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors([]);
    setSubmittedData(null);
  };

  return (
    <main className="app-container">
      <h2 className="app-title">Реєстрація</h2>

      <RegistrationForm
        formData={formData}
        onChange={setFormData}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />

      <ErrorList errors={errors} />

      <SubmittedTable data={submittedData} />
    </main>
  );
}

export default App;