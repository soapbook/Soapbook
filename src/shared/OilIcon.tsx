// Original source silhouettes; labels carry exact ingredient/variant identity.
const sunflower =
  "M9 5Q12-2 15 5q7-3 4 4 7 3 0 6 3 7-4 4-3 7-6 0-7 3-4-4-7-3 0-6-3-7 4-4Z";

export const oilDrawings: Record<string, string[]> = {
  mango: [
    "M15 6C10 3 4 7 3 13c-1 5 2 8 7 8 6 0 11-6 10-11q-1-3-5-4Z",
    "M12 9q-5 1-5 6M15 6q0-5 7-4-2 5-7 4Z",
  ],
  cocoa: [
    "M12 4C8 4 4 8 4 12c0 5 4 8 8 10 4-2 8-5 8-10 0-4-4-8-8-8Z",
    "M12 4c-5 5-5 12 0 18 5-6 5-13 0-18Zm0 0 1-2",
  ],
  peanut: [
    "M13 3c-3 0-5 2-5 5 0 4-5 3-5 8a6 6 0 0 0 12 0c0-4 5-3 5-8 0-3-3-5-7-5Z",
    "m12 7 3 2m-8 6 4 3",
  ],
  maize: [
    "M7 12V8a5 5 0 0 1 10 0v4M12 3v12M7 8h10M8 12h8",
    "M12 22q-9-3-9-12 9 3 9 12Zm0 0q9-3 9-12-9 3-9 12Z",
  ],
  soybean: [
    "M5 20C0 15 6 10 8 8c4-4 9-6 12-3s-1 9-5 13q-6 6-10 2ZM20 5l1-3",
    "M8 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Zm4-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Zm4-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Z",
  ],
  sesame: [
    "M10 3C3 4 1 11 5 12s7-4 5-9Zm10 3c-6 2-8 8-4 9s6-4 4-9ZM12 15c-6-1-10 4-6 6s7-2 6-6Z",
  ],
  grapeseed: [
    "M12 7q1-5 6-5M12 6Q9 1 4 3q2 4 8 3Z",
    "M6 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm6 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm6 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    "M7 13a3 3 0 1 0 5 2.5 3 3 0 1 0 5-2.5M10 18a2.5 2.5 0 1 0 4 0",
  ],
  olive: [
    "M10 11Q11 6 17 3M12 7Q4 10 3 3q7-2 9 4ZM11 9q6-5 11 1-6 5-11-1Z",
    "M11 11c-5-2-11 7-6 10s11-7 6-10ZM8 14l-1 2",
  ],
  coconut: [
    "M2 10a10 5 0 0 1 20 0v1a10 10 0 0 1-20 0Z",
    "M2 10a10 5 0 0 0 20 0M6 10q6-4 12 0M7 16l1 2m4-2v2m5-2-1 2",
  ],
  lard: [
    "M5 8 3 3q4 0 6 2.5m6 0Q17 3 21 3l-2 5",
    "M21 13a9 8 0 1 1-18 0 9 8 0 1 1 18 0Z",
    "M7 16a5 3 0 1 0 10 0 5 3 0 1 0-10 0M10 16h.01M14 16h.01M8 10h.01M16 10h.01",
  ],
  tallow: [
    "M6 6h12v10a6 5 0 0 1-12 0Z",
    "M6 6Q2 6 2 2M18 6q4 0 4-4M6 11l-4-2m16 2 4-2",
    "M6 16q6-2 12 0M10 10h.01M14 10h.01M10 18h.01M14 18h.01",
  ],
  palm: [
    "M13 9q1 7-3 12M6 21h10",
    "M13 9Q8 0 3 6q6-1 10 3ZM13 9Q6 6 3 14q6 0 10-5Zm0 0q2-8 8-5-4 1-8 5Zm0 0q7-3 8 5-6-1-8-5Z",
  ],
  sunflower: [sunflower, "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"],
  canola: [
    "M12 4C8-1 3 4 7 8c-4 4 1 8 5 4 4 4 9 0 5-4 4-4-1-9-5-4ZM12 8h.01",
    "M12 12v10m0-2q-8 1-8-5 7-1 8 5Zm0 1q8 0 8-6-7 0-8 6Z",
  ],
  rice: [
    "M7 22Q15 13 16 2",
    "M15 7Q8 7 9 2q6-1 6 5Zm-2 5q2-7 8-6-1 6-8 6Zm0-1Q5 13 5 7q6-1 8 4Zm-3 7q3-7 9-4-2 6-9 4Zm0 0q-7 1-7-5 6-1 7 5Z",
  ],
  avocado: [
    "M12 2c-4 0-4 5-7 9a8 7.5 0 1 0 14 0c-3-4-3-9-7-9Z",
    "M12 10a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z",
  ],
  castor: [
    "M16 3C8 1 2 9 4 16c2 8 12 6 15 0 2-3 0-5-2-6-3-2 4-6-1-7Z",
    "M12 6q-8 6-3 12",
  ],
  shea: [
    "M12 7Q6 0 2 5q4 5 10 2Zm0 0 5-4",
    "M15 9a6 6 0 1 0 0 12 6 6 0 1 0 0-12ZM16 12q3 2 1 5M10 10a5 5 0 1 0 0 9",
  ],
  "sunflower-ho": [sunflower, "M9.5 9v6m5-6v6m-5-3h5"],
  babassu: [
    "M12 9Q9 1 3 5m9 4q3-8 9-4M12 9V2",
    "M7 9c-6 0-6 12 0 12S13 9 7 9Zm10-1c-6 0-6 12 0 12s6-12 0-12Z",
    "M7 13v4m10-5v4",
  ],
  almond: [
    "M14 2C6 6 2 14 6 19c3 4 9 3 12-2 3-5 0-11-4-15Z",
    "M13 7q-6 7-3 11",
  ],
  "palm-kernel": [
    "M11 5C6 5 1 16 6 20s14-1 11-9q-2-6-6-6Z",
    "M11 9c-4 1-5 8-1 9s6-7 1-9ZM13 5q4-5 9-1m-9 1q5-1 8 3",
  ],
  flaxseed: [
    "M5 3c-4 6-3 14 3 14S12 6 5 3Zm13 4c-6 4-7 13-2 14 6 1 7-8 2-14Z",
    "m7 9 1 4m9 0-1 4",
  ],
};

export default function OilIcon({
  id,
  size = 20,
}: {
  id: string;
  size?: number;
}) {
  const paths = Object.hasOwn(oilDrawings, id)
    ? oilDrawings[id]
    : ["M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z"];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ingredient-icon"
      data-oil={id}
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
