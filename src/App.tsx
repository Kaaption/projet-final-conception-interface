import { useState } from "react";
import "./App.css";

type Day = "Samedi" | "Dimanche";
type Stage = "Atlas" | "Écho" | "Rivage";
type View = "program" | "selection";

interface Concert {
  id: string;
  day: Day;
  start: string;
  end: string;
  stage: Stage;
  artist: string;
  style: string;
}

const DAYS: Day[] = ["Samedi", "Dimanche"];
const STAGES: Stage[] = ["Atlas", "Écho", "Rivage"];

const CONCERTS: Concert[] = [
  { id: "s1", day: "Samedi", start: "15h00", end: "16h00", stage: "Atlas", artist: "Lune Rouge", style: "Indie" },
  { id: "s2", day: "Samedi", start: "15h30", end: "16h30", stage: "Écho", artist: "Nébula", style: "Électro" },
  { id: "s3", day: "Samedi", start: "17h00", end: "18h00", stage: "Rivage", artist: "Milo & June", style: "Folk" },
  { id: "s4", day: "Samedi", start: "17h30", end: "18h30", stage: "Atlas", artist: "Les Orages", style: "Rock" },
  { id: "s5", day: "Samedi", start: "19h00", end: "20h00", stage: "Écho", artist: "Kobalt", style: "Techno" },
  { id: "s6", day: "Samedi", start: "20h00", end: "21h00", stage: "Rivage", artist: "Soleil Noir", style: "Soul" },
  { id: "d1", day: "Dimanche", start: "15h00", end: "16h00", stage: "Rivage", artist: "Alba", style: "Jazz" },
  { id: "d2", day: "Dimanche", start: "15h30", end: "16h30", stage: "Atlas", artist: "Velours", style: "Pop" },
  { id: "d3", day: "Dimanche", start: "17h00", end: "18h00", stage: "Écho", artist: "Phase 7", style: "House" },
  { id: "d4", day: "Dimanche", start: "17h30", end: "18h30", stage: "Rivage", artist: "Les Dunes", style: "Folk" },
  { id: "d5", day: "Dimanche", start: "19h00", end: "20h00", stage: "Atlas", artist: "Nuit Blanche", style: "Rock" },
  { id: "d6", day: "Dimanche", start: "20h00", end: "21h00", stage: "Écho", artist: "Mirage", style: "Électro" },
];

function Header({
  view,
  onViewChange,
  count,
  children,
}: {
  view: View;
  onViewChange: (v: View) => void;
  count: number;
  children?: React.ReactNode;
}) {
  return (
    <header className="header">
      <h1 className="header__title">Y-Festival</h1>
      <nav className="header__nav">
        <button
          className={view === "program" ? "is-active" : ""}
          onClick={() => onViewChange("program")}
        >
          Programme
        </button>
        <button
          className={view === "selection" ? "is-active" : ""}
          onClick={() => onViewChange("selection")}
        >
          Ma sélection ({count})
        </button>
        {children}
      </nav>
    </header>
  );
}

function DayTabs({
  day,
  onChange,
}: {
  day: Day | null;
  onChange: (d: Day | null) => void;
}) {
  return (
    <div className="day-tabs" role="tablist">
      {DAYS.map((d) => (
        <button
          key={d}
          role="tab"
          aria-selected={d === day}
          className={d === day ? "is-active" : ""}
          onClick={() => onChange(d === day ? null : d)}
        >
          {d}
        </button>
      ))}
    </div>
  );
}

function StageLegend() {
  return (
    <ul className="stage-legend">
      {STAGES.map((s) => (
        <li key={s} className={`stage-legend__item stage--${s}`}>
          {s}
        </li>
      ))}
    </ul>
  );
}

function ConcertCard({
  concert,
  isSelected,
  onToggle,
}: {
  concert: Concert;
  isSelected: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <article
      className={`concert stage--${concert.stage} ${isSelected ? "is-selected" : ""}`}
    >
      <div className="concert__time">
        {concert.day} | {concert.start} – {concert.end}
      </div>
      <div className="concert__info">
        <h3 className="concert__artist">{concert.artist}</h3>
        <span className="concert__style">{concert.style}</span>
        <span className="concert__stage">{concert.stage}</span>
      </div>
      <button
        className="concert__action"
        aria-pressed={isSelected}
        onClick={() => onToggle(concert.id)}
      >
        {isSelected ? "Retirer" : "Ajouter"}
      </button>
    </article>
  );
}

function Program({
  concerts,
  selected,
  onToggle,
}: {
  concerts: Concert[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <section className="program">
      {concerts.map((c) => (
        <ConcertCard
          key={c.id}
          concert={c}
          isSelected={selected.includes(c.id)}
          onToggle={onToggle}
        />
      ))}
    </section>
  );
}

function MySelection({
  concerts,
  onToggle,
}: {
  concerts: Concert[];
  onToggle: (id: string) => void;
}) {
  if (concerts.length === 0) {
    return <p className="empty">Aucun concert sélectionné.</p>;
  }
  return (
    <section className="selection">
      {concerts.map((c) => (
        <ConcertCard key={c.id} concert={c} isSelected onToggle={onToggle} />
      ))}
    </section>
  );
}

export default function App() {
  const [day, setDay] = useState<Day | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [view, setView] = useState<View>("program");

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const dayConcerts = day ? CONCERTS.filter((c) => c.day === day) : CONCERTS;
  const selectedConcerts = CONCERTS.filter((c) => selected.includes(c.id));

  return (
    <div className="app">
    <Header
      view={view}
      onViewChange={(v) => {
        setView(v);
        if (v === "program") setDay(null);
      }}
      count={selected.length}
    >
      {view === "program" && <DayTabs day={day} onChange={setDay} />}
    </Header>
      <main>
        {view === "program" ? (
          <>
            <Program
              concerts={dayConcerts}
              selected={selected}
              onToggle={toggle}
            />
          </>
        ) : (
          <MySelection concerts={selectedConcerts} onToggle={toggle} />
        )}
      </main>
    </div>
  );
}