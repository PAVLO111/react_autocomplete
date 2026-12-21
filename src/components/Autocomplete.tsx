import { filteredPeople } from '../App';
import { Person } from '../types/Person';

export const Autocomplete = () => {
  return (
    <div className="dropdown-content">
      {filteredPeople.map(person: Person => (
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
