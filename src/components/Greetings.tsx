import { useState, useEffect, useRef } from 'react';

// ---------------------- test_3 ---------------------
// --- оновив сторінку, і в полі вже блимає курсор ---

export const Greetings = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  // const inputRef = useRef(null);

  useEffect(() => {
    // ?. - якщо inputRef порожній, помилки не буде
    inputRef.current?.focus(); //   //  ?. - important
  }, []);

  return <input type="text" ref={inputRef} />;
};

// ------------------------ test_2 -------------------------
// ---Змінюється назва вкладки, коли вводиш текст в інпут---

// export const Greetings = () => {
//   const [name, setName] = useState('');

//   useEffect(() => {
//     document.title = `Hello ${name}`;
//   }, [name]); //      //  OK
//   // }, []);          //  empty, only 1 rendering

//   return (
//     <input
//       type="text"
//       value={name}
//       onChange={event => setName(event.target.value)}
//     />
//   );
// };

// ----------------- test_1 -----------------

// export const Greetings = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = `Кліків: ${count}`;
//   }, [count]); // залежності

//   return (
//     <button
//       className="button_greetings"
//       type="button"
//       onClick={() => setCount(count + 1)}
//     >
//       +1
//     </button>
//   );
// };
