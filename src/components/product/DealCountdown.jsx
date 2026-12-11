import { useEffect, useState } from "react";

// Time left until midnight
function getTimeLeft() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const seconds = Math.floor((midnight - now) / 1000);
  const pad = (value) => String(value).padStart(2, "0");
  return {
    hours: pad(Math.floor(seconds / 3600)),
    minutes: pad(Math.floor(seconds / 60) % 60),
    seconds: pad(seconds % 60),
  };
}

function DealCountdown() {
  // L1 => Data
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  // L2 => Effects
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  // L4 => View
  return (
    <div className="card-top flex flex-col items-center gap-1.25 py-4">
      <p className="text-sm font-extrabold text-gray-400">Deal of the Day</p>
      <div className="date flex flex-col items-center">
        <div className="flex items-center gap-1.5 text-lg font-extrabold text-gray-800 tabular-nums">
          <span>{timeLeft.hours}</span>
          <span>:</span>
          <span>{timeLeft.minutes}</span>
          <span>:</span>
          <span>{timeLeft.seconds}</span>
        </div>
        <div className="date-info flex gap-6 text-xs text-gray-400">
          <span>hour</span>
          <span>min</span>
          <span>sec</span>
        </div>
      </div>
    </div>
  );
}

export default DealCountdown;
