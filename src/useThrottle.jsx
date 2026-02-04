import { useState, useRef, useEffect } from "react";

export default function useThrottle({ value, delay }) {
  const [data, setData] = useState(value);
  const lastRun = useRef(Date.now());

  useEffect(() => {
    const now = Date.now();

    if (now - lastRun.current >= delay) {
      setData(value);
      lastRun.current = now;
    }
  }, [value, delay]);

  return data;
}
