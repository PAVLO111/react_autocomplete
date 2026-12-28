import { useState, useRef } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  const test = useRef(0);
  let plain = 15;

  console.log('виклик:', count, plain, test);

  return (
    <button
      className="button"
      onClick={() => {
        plain += 1;
        test.current += 1;
        setCount(count + 1);
      }}
    >
      {count}
    </button>
  );
}
