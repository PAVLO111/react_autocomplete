import { Person } from '../types/Person';

type Props = {
  people: Person[];
  delay: number;
  onSelected: string;
};

export const Autocomplete: React.FC<Props> = ({ people }) => {
  return (
    <div className="dropdown-content">
      {people.map(person => (
        <div
          key={person.name}
          className="dropdown-item"
          data-cy="suggestion-item"
        >
          <p className="has-text-link">{person.name}</p>
        </div>
      ))}
    </div>
  );
};
