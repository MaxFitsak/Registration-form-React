import './FormActions.css';

interface FormActionsProps {
  onSubmit: () => void;
  onReset: () => void;
}

export function FormActions({ onSubmit, onReset }: FormActionsProps) {
  return (
    <div className="form-actions">
      <button
        type="button"
        className="form-actions__btn form-actions__btn--primary"
        onClick={onSubmit}
      >
        Зареєструватися
      </button>
      <button type="button" className="form-actions__btn" onClick={onReset}>
        Скинути
      </button>
    </div>
  );
}