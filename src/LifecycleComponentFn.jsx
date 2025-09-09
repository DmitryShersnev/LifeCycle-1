import { useState, useEffect } from "react";

const LifecycleComponentFn = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("Did Mount Fn");
  }, []);
  useEffect(() => {
    console.log(`Fn Count: ${count}`);
  }, [count]);
  useEffect(() => {
    return () => {
      console.log(`Компонент удалён (Fn)`);
    };
  }, []);
  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount((count) => count + 1)}>Click</button>
    </>
  );
};

export default LifecycleComponentFn;
