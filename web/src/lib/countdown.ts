import { useEffect, useState } from "react";

import { APPLICATION_DEADLINE } from "./deadline";

export const EVENT_START = new Date("2027-03-20T00:00:00-07:00");

const pad = (value: number) => String(value).padStart(2, "0");

export function getCountdown(now = new Date()) {
  const beforeDeadline = now < APPLICATION_DEADLINE;
  const target = beforeDeadline ? APPLICATION_DEADLINE : EVENT_START;
  const label = beforeDeadline ? "Until applications close" : "Until FullyHacks";

  const left = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(left / 86400000);
  const hours = Math.floor(left / 3600000) % 24;
  const minutes = Math.floor(left / 60000) % 60;

  return { label, text: `${pad(days)}d : ${pad(hours)}h : ${pad(minutes)}m` };
}

export function useCountdown() {
  const [countdown, setCountdown] = useState(() => getCountdown());

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    // line the tick up with the next minute
    const schedule = () => {
      const delay = Math.max(60000 - (Date.now() % 60000), 1000);
      timer = setTimeout(() => {
        setCountdown(getCountdown());
        schedule();
      }, delay);
    };

    schedule();
    return () => clearTimeout(timer);
  }, []);

  return countdown;
}
