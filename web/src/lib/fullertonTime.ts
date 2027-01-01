import { useEffect, useState } from "react";

const hourFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "2-digit",
  hourCycle: "h23",
});

export const getFullertonHour = (date: Date = new Date()): number => {
  const part = hourFormatter.formatToParts(date).find((p) => p.type === "hour");
  return Number(part?.value);
};

export const isNight = (hour: number): boolean => hour >= 20 || hour < 5;

// la offset is a whole hour from utc, so the hour flips on utc hour boundaries
export const useFullertonHour = (): number => {
  const [hour, setHour] = useState(getFullertonHour);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timeout = setTimeout(
        () => {
          setHour(getFullertonHour());
          schedule();
        },
        Math.max(3600000 - (Date.now() % 3600000) + 1000, 1000),
      );
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  return hour;
};
