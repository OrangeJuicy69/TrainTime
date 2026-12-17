

const BASE = "https://transport.opendata.ch/v1";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Define TypeScript interfaces for the API response
//every section has a interface 
//the sections are for things like Start, Stop, connections, etc.
interface Prognosis {
  platform: string | null;
  departure: string | null;
  arrival: string | null;
}

interface Stop {
  station: { name: string };
  departure: string | null;
  arrival: string | null;
  platform: string | null;
  prognosis?: Prognosis | null;
}

interface Journey {
  category?: string;
  number?: string;
}

interface Section {
  journey: Journey | null; // null for walking sections
  departure: Stop;
  arrival: Stop;
}

interface Connection {
  sections: Section[];
}

interface ConnectionsResponse {
  connections: Connection[];
}

// "2026-12-15T08:04:00+01:00" -> "08:04"
const hhmm = (iso: string | null): string => (iso ? iso.slice(11, 16) : "--:--");

// Prefer the real-time platform, fall back to the scheduled one
const platform = (stop: Stop): string =>
  stop.prognosis?.platform || stop.platform || "?";

function formatConnection(conn: Connection): string {
  const sections = conn.sections.filter((s) => s.journey !== null);

  //Copilot suggested this, but it doesn't work because the first section is always a walking section
  // I never used Api sections and also such things with walking sections, so I don't know if this is correct. But it works for the current example.
  return sections
    .map((s, i) => {
      const label =
        i === 0
          ? `${s.departure.station.name} → ${s.arrival.station.name}`
          : `${s.journey?.category ?? ""} ${s.journey?.number ?? ""}`.trim();

      return (
        `${label} ${hhmm(s.departure.departure)}  ab Gleis ${platform(s.departure)}` +
        `   an ${hhmm(s.arrival.arrival)}`
      );
    })
    .join("  ");
}

//It only shows for now Bern → Thun, but you can change the parameters in the URL to get other connections. The limit parameter is set to 4, so it will show 4 connections.
async function main(): Promise<void> {
  const url = new URL(`${BASE}/connections`);
  url.searchParams.set("from", "Bern");
  url.searchParams.set("to", "Thun");
  url.searchParams.set("limit", "4");
  

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);

  const data = (await res.json()) as ConnectionsResponse;
  for (const conn of data.connections) {
    console.log(formatConnection(conn));
  }
  //repeat the main function every 30 seconds 
  //for testing purposes, the Rate limit is not fixed (look in the API documentation(https://transport.opendata.ch))
  await sleep(30000);
  return main(); // repeat indefinitely
}

// Start the main function and catch any errors
main().catch((err) => {
  console.error(err);
  
});