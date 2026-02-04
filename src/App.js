import { useState, useEffect } from "react";
import useThrottle from "./useThrottle";
import useFetch from "./useFetch";

export default function App() {
  const [count, setCount] = useState(0);

  // throttle the changing value
  const throttledCount = useThrottle({ value: count, delay: 3000 });
  const { data } = useFetch("https://fakestoreapi.com/products/");
  function handleClick() {
    setCount((prev) => prev + 1);
  }
  console.log(data);
  useEffect(() => {
    console.log("Throttled value:", throttledCount);
  }, [throttledCount]);

  return (
    <div>
      <button onClick={handleClick}>Click fast</button>
      <p>Actual: {count}</p>
      <p>Throttled: {throttledCount}</p>
    </div>
  );
}
