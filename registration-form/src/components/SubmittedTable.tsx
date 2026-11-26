import { type RegistrationFormData } from '../types/form';
import './SubmitedTable.css';

interface SubmittedTableProps {
  data: RegistrationFormData | null;
}

export function SubmittedTable({ data }: SubmittedTableProps) {
  if (!data) return null;

  return (
    <section className="submitted-section">
      <h3 className="submitted-section__title">Введені дані</h3>
      <table className="submitted-table">
        <tbody>
          <tr>
            <th>Логін</th>
            <td>{data.login}</td>
          </tr>
          <tr>
            <th>Пароль</th>
            <td>{data.password}</td>
          </tr>
          <tr>
            <th>Повне ім&apos;я</th>
            <td>{data.fullName}</td>
          </tr>
          <tr>
            <th>Стать</th>
            <td>{data.gender}</td>
          </tr>
          <tr>
            <th>Спеціалізація</th>
            <td>{data.specializations.join(', ')}</td>
          </tr>
          <tr>
            <th>Посада</th>
            <td>{data.position}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}