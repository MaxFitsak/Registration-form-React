import './ErrorList.css';

interface ErrorListProps {
  errors: string[];
}

export function ErrorList({ errors }: ErrorListProps) {
  if (errors.length === 0) return null;

  return (
    <div className="error-box">
      <ul className="error-box__list">
        {errors.map((err, index) => (
          <li key={index} className="error-box__item">
            {err}
          </li>
        ))}
      </ul>
    </div>
  );
}