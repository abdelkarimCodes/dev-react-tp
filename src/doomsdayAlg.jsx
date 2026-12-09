import { useState } from "react";

const dayNames = {
  1: "Lundi",
  2: "Mardi",
  3: "Mercredi",
  4: "Jeudi",
  5: "Vendredi",
  6: "Samedi",
  7: "Dimanche",
};

const centuryAnchors = [2, 7, 5, 3];

const doomsdays = [
  [3, 14],
  [4, 4], [6, 6], [8, 8], [10, 10], [12, 12],
  [5, 9], [9, 5],
  [7, 11], [11, 7],
];

function getCenturyAnchor(cc) {
  const index = ((cc % 4) + 4) % 4;
  return centuryAnchors[index];
}

function getDayOfWeek(dateString) {
  if (!dateString) return null;

  const [y, m, d] = dateString.split("-").map(Number);
  const yy = y % 100;
  const cc = Math.floor(y / 100);

  const anchor = getCenturyAnchor(cc);
  const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const q12 = Math.floor(yy / 12);
  const r12 = yy % 12;
  const q4 = Math.floor(r12 / 4);

  const sum = q12 + r12 + q4 + anchor;
  const doomsdayNumber = sum % 7 === 0 ? 7 : sum % 7;

  let diff = 0;

  if (m === 1) {
    const ref = isLeap ? 4 : 3;
    diff = d - ref;
  } else if (m === 2) {
    const ref = isLeap ? 29 : 28;
    diff = d - ref;
  } else {
    const found = doomsdays.find(([mm]) => mm === m);
    diff = d - found[1];
  }

  let finalDay = doomsdayNumber + diff;
  finalDay = ((finalDay - 1) % 7 + 7) % 7 + 1;

  return dayNames[finalDay];
}

export default function DoomsdayCalculator() {
  const [date, setDate] = useState("");

  const result = getDayOfWeek(date);

  return (
    <div>
      <h2>Doomsday Calculator</h2>
      <p>Entez une date:</p>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {date && (
        <h3>Cette date tombe un {result}</h3>
      )}
    </div>
  );
}