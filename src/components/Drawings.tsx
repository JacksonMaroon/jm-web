// The skyline and project spot illustrations share the page’s ink and paper colors.
export function Skyline() {
  return (
    <svg className="skyline" width="84" height="38" viewBox="0 0 108 48" aria-hidden="true"
      fill="var(--paper)" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 42v-7h5v-5h5v-5h6v14h4V21h6v-5l2-3 2 3v22h6V24h3v-6h2v-6h2V8h2v4h1v6h3v6h2v18m-7-34V1" />
      <path d="M54 42V30h5v-6h5v15h5V21l4-11 4 11v21m-4-32V6m-3.4 16q3.6-4 7 0m-6.6 4q3.2-3.5 6.8 0" />
      <path d="M11 33h8v9M20 32h8v10m1 0v-7h7V25h6v17m11 0v-5h3v-4h6v9m3 0v-9h3v-4h4v13m3 0V32h5V20h7v22m0-8v-6h5v6h6v8" />
      <path d="M92 28v-5l3-2 3 2v5h-6m1 0v5m4-5v5m-2-12v-1" />
      <path d="M14 35v5m3-5v5m9-15v5m5-8v10m7-4v11m6-16v17m2.5-19v19M49 17v23m2-14v12m10-11v3m13-8v8m8.5-8v16m2.3-16v16m5-7v7" strokeWidth=".85" />
      <path d="M1 42.2q27-.8 58-.1t46 0M13 45h16m5 .4h21m6-.4h5m7 .3h23" />
    </svg>
  );
}

function ReportEval() {
  return (
    <>
      <path d="M12 88h54m-44 3h32m10-1 18-.5m-10-2h18" />
      {/* Back stacked pages */}
      <path d="M27 14h47l9 10v61H27Z" fill="var(--wash)" />
      <path d="M21 19h47l9 10v57H21Z" fill="var(--paper)" />
      <path d="M68 19v10h9" />
      {/* Top report clip / header rule */}
      <path d="M27 27h24m-24 4h16" strokeWidth="1.6" />
      <path d="M27 36h44" strokeWidth=".95" />
      {/* Checklist rows with checkmarks & small hatching */}
      <path d="M28 45l2.5 2.6 4.8-5.2" strokeWidth="1.5" />
      <path d="M39 44h28m-28 3.5h20" strokeWidth="1.05" />
      <path d="M28 57l2.5 2.6 4.8-5.2" strokeWidth="1.5" />
      <path d="M39 56h24m-24 3.5h15" strokeWidth="1.05" />
      <path d="M28 69l2.5 2.6 4.8-5.2" strokeWidth="1.5" />
      <path d="M39 68h18m-18 3.5h12" strokeWidth="1.05" />
      {/* Subtle cross-hatch shadow on back page edge */}
      <path d="M77 32l4-3m-4 7l5-4m-5 8l5-4m-5 8l5-4m-5 8l5-4m-5 8l5-4m-5 8l5-4m-5 8l5-4" strokeWidth=".85" />
      {/* Magnifying lens inspecting lower-right check */}
      <circle cx="69" cy="67" r="12.5" fill="var(--wash)" />
      <circle cx="69" cy="67" r="10.2" fill="var(--paper)" />
      <path d="M63.5 67.2 67.4 71l7.2-8" strokeWidth="1.8" />
      <path d="M78.2 76.2 88 86" strokeWidth="3.2" />
      <path d="M78.2 76.2 88 86" stroke="var(--paper)" strokeWidth="1" />
    </>
  );
}

function Telephone() {
  return (
    <>
      <path d="M14 85q21 3 54 0l21-5m-74 8 23 1m5 0h7m7 0h11m8-4h6" />
      <path d="M19 35C1 37 7 54 12 61S23 75 16 82c-4 4-11 1-9-5s9-1 5 4c-2 2-5-2-3-6s8 1 5 2c-4 3-7-3-5-5s9 1 5 3c-3 2-7-3-5-6s9 1 5 2c-3 2-7-3-5-6s7 1 5 3c-3 3-8-2-6-6s7 0 5 2c-3 3-7-2-6-5s7-1 5 2c-3 3-7-1-7-4s6-2 6 0c-1 4-7 1-7-3s6-2 6-1c0 3-6 1-6-3s5-3 6-1c0 3-6 1-5-3s6-4 6-1c0 2-5 1-4-3s7-4 7-2c0 3-5 2-5-1s6-5 8-4M11 83q14 3 20-4" strokeWidth="1.05" />
      <path fill="var(--wash)" d="M21 69c0-4 7-13 12-22l1-13 37-1 4 11c4 9 13 17 13 24v7q-.5 4-5 5l-12 3-48-2q-4-1-4-6Z" />
      <path fill="var(--paper)" d="M19 71c0-5 7-12 11-28l37-1c1 10 10 19 10 30v6q0 5-6 5l-46-1q-6 0-6-6Z" />
      <path d="M20 74q-1 5 6 5.5l43 1.1q7 .1 8-4l11-4m-68-4q.8 3 6 3.4l44 1.2q5 0 6-3.4l11-3m-66 2q7-10 10-19m39-3q-14-3-26-1m27 .2q5 17 8 19m-6-17q4 12 7.8 16m-3.8-11 6 11M80 68v6m3-8v8m2-9v7M26 75l5 .1m4 0 31 .8m2 0h3" strokeWidth="1.1" />
      <ellipse cx="48" cy="59" rx="18" ry="11.5" fill="var(--wash)" />
      <ellipse cx="48" cy="57.4" rx="17.4" ry="10.5" fill="var(--paper)" />
      <ellipse cx="48" cy="57" rx="7" ry="4.4" />
      <path d="M44 57h8m-6-1.5 4-.1m-3 3 2 .1" strokeWidth=".85" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 11) * 2 * Math.PI + 1.1;
        return <ellipse key={i} cx={(48 + Math.cos(a) * 12.75).toFixed(2)} cy={(57 + Math.sin(a) * 7.6).toFixed(2)} rx="2.1" ry="1.35" fill="currentColor" />;
      })}
      <path d="M59 62.5 66 60l-4 3Z" fill="currentColor" />
      <path d="m32 42 1-9h3l2 11m25-1 1-11h3l2 11M30 40l39 1m-28-7v6m16-7v6" />
      <path fill="var(--paper)" d="M15 33q-3-9 8-13c12-5 40-5 55 1 7 2 10 8 7 15l-3 7q-1 4-9 2t-11-5l1-9c-8-2-21-2-28 0l.2 9q-1 4-10 4t-10-4Z" />
      <path d="M16 33q7 3 19 .1M15 36q10 3 20 .1M15 39q10 3 20 .1m28-4q12 5 22 0m-23 3q11 5 22 0m-21 3q11 5 20 0M20 24q5-5 24-5m4 0h3m12 0q17 3 19 8m-51 4q4-5 16-5t19 3m-29-.8q13-2 25 .4M19 28l-1 5m4-6-1 7m4-6v6m3-4v4m3-4v4m36-3-1 4m4-3-1 4m4-5-1 6m4-7-1 7m4-8-1 8m4-6-1 5" strokeWidth="1" />
      <path d="m80 16 4-6m2 10 7-4m-4 10 6-1M16 16l-3-4m-2 9-6-2" />
    </>
  );
}

function Chart() {
  return (
    <>
      <path d="M14 84h46m-37 3h31m8-1 17-.5m-9-2h19" />
      <path d="M47 71v7l-18 5m23-12v7l19 5m-41 .6H70M48 79l-8 4m12-4 8 4" strokeWidth="1.8" />
      <path d="M11 22h78v48H11z" fill="var(--paper)" />
      <path d="M9 19h82v4H9zm1 50h80v4H10z" fill="var(--wash)" />
      <path d="M12 21h76m-74 4v42m72-41v40M14 71h21m6 0h32" strokeWidth=".9" />
      <path d="M20 30h23m-23 3h15" strokeWidth="1.8" />
      <path d="M20 39h58M20 47h58M20 55h58" strokeDasharray="1 3" strokeWidth=".9" />
      <path d="M21 63h61" strokeWidth="1.6" />
      <path d="M23 62V52h8v10m5 0V45h8v17m5 0V48h8v14m5 0V39h8v23m5 0V31h7v31" fill="var(--wash)" />
      <path d="m24 57 5-4m-5 8 6-6m-3 7 3-3m8-9 4-4m-5 9 6-6m-6 10 6-6m-5 9 5-5m-1 5 1-1m7-6 6-6m-6 10 6-6m-5 9 5-5m-1 5 1-1m7-16 5-5m-5 9 6-6m-6 10 6-6m-6 10 6-6m-6 10 6-6m-3 7 3-3m7-23 4-4m-4 8 5-5m-5 9 5-5m-5 9 5-5m-5 9 5-5m-5 9 5-5m-5 9 5-5m-2 6 2-2" strokeWidth="1.15" />
      <path d="m23 45 16-8 14 4 15-12m-6 .4 7-.9-1 6.5" strokeWidth="1.8" />
    </>
  );
}

const drawings = { "clinical-eval": ReportEval, phone: Telephone, charts: Chart };

export function ProjectDrawing({ name }: { name: keyof typeof drawings }) {
  const Drawing = drawings[name];
  return (
    <svg className="drawing" width="90" height="90" viewBox="0 0 100 100" stroke="currentColor" strokeWidth="1.45"
      strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
