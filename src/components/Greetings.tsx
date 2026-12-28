import { useState, useEffect } from 'react';
// import
// export

export const Greetings = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Кліків: ${count}`;
  }, [count]); // залежності

  return (
    <button
      className="button_greetings"
      type="button"
      onClick={() => setCount(count + 1)}
    >
      +1
    </button>
  );
};
