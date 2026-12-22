const paths = {
  offline: "M2 2l20 20M2 8a17 17 0 0 1 3-2m4-1.8A17 17 0 0 1 22 8M5 12a11 11 0 0 1 4.5-2.4M14 9.5a11 11 0 0 1 5 2.5M8.5 16a5 5 0 0 1 6.5-.4M12 20h.01",
  lock: "M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM12 14v3",
  infinity: "M12 12c-2 3-3.5 5-6 5a5 5 0 1 1 0-10c5 0 7 10 12 10a5 5 0 1 0 0-10c-2.5 0-4 2-6 5Z",
  wallet: "M20 9V7H5a2 2 0 0 1-.4-4L17 1.8v5M3 5v13a2 2 0 0 0 2 2h15v-4M21 11h-5a2.5 2.5 0 0 0 0 5h5z",
  bell: "M4 17h16c-2-3-2-5-2-8a6 6 0 0 0-12 0c0 3 0 5-2 8ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1",
  people: "M3 20a6 6 0 0 1 12 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 4 5",
  chart: "M4 19V9m5 10V4m6 15v-7m5 7V7",
  check: "M4 12l5 5L20 6",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
    strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
