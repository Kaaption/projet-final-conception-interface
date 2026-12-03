import { useState, type ReactNode } from "react";
import "./App.css";

type Jour = "Samedi" | "Dimanche";
type Vue = "programme" | "selection";

interface Concert {
  id: string;
  jour: Jour;
  debut: string;
  fin: string;
  scene: string;
  artiste: string;
  style: string;
}

const JOURS: Jour[] = ["Samedi", "Dimanche"];

const CONCERTS: Concert[] = [
  { id: "s1", jour: "Samedi", debut: "15h00", fin: "16h00", scene: "Atlas", artiste: "Lune Rouge", style: "Indie" },
  { id: "s2", jour: "Samedi", debut: "15h30", fin: "16h30", scene: "Écho", artiste: "Nébula", style: "Électro" },
  { id: "s3", jour: "Samedi", debut: "17h00", fin: "18h00", scene: "Rivage", artiste: "Milo & June", style: "Folk" },
  { id: "s4", jour: "Samedi", debut: "17h30", fin: "18h30", scene: "Atlas", artiste: "Les Orages", style: "Rock" },
  { id: "s5", jour: "Samedi", debut: "19h00", fin: "20h00", scene: "Écho", artiste: "Kobalt", style: "Techno" },
  { id: "s6", jour: "Samedi", debut: "20h00", fin: "21h00", scene: "Rivage", artiste: "Soleil Noir", style: "Soul" },
  { id: "d1", jour: "Dimanche", debut: "15h00", fin: "16h00", scene: "Rivage", artiste: "Alba", style: "Jazz" },
  { id: "d2", jour: "Dimanche", debut: "15h30", fin: "16h30", scene: "Atlas", artiste: "Velours", style: "Pop" },
  { id: "d3", jour: "Dimanche", debut: "17h00", fin: "18h00", scene: "Écho", artiste: "Phase 7", style: "House" },
  { id: "d4", jour: "Dimanche", debut: "17h30", fin: "18h30", scene: "Rivage", artiste: "Les Dunes", style: "Folk" },
  { id: "d5", jour: "Dimanche", debut: "19h00", fin: "20h00", scene: "Atlas", artiste: "Nuit Blanche", style: "Rock" },
  { id: "d6", jour: "Dimanche", debut: "20h00", fin: "21h00", scene: "Écho", artiste: "Mirage", style: "Électro" },
];

function Header({
  vue,
  changerVue,
  nbSelection,
  children,
}: {
  vue: Vue;
  changerVue: (v: Vue) => void;
  nbSelection: number;
  children?: ReactNode;
}) {
  return (
    <header className="header">
      <h1 className="header__title">Festival de Musique</h1>
      <nav className="header__nav">
        <button onClick={() => changerVue("programme")}>Programme</button>
        <button onClick={() => changerVue("selection")}>
          Ma sélection ({nbSelection})
        </button>
        {children}
      </nav>
    </header>
  );
}

function BoutonsJours({
  jourChoisi,
  choisirJour,
}: {
  jourChoisi: Jour | null;
  choisirJour: (j: Jour | null) => void;
}) {
  return (
    <div className="day-tabs">
      {JOURS.map((j) => (
        <button
          key={j}
          className={j === jourChoisi ? "is-active" : ""}
          // si on reclique sur le jour déjà choisi, on revient aux 2 jours
          onClick={() => choisirJour(j === jourChoisi ? null : j)}
        >
          {j}
        </button>
      ))}
    </div>
  );
}

function BlocConcert({
  concert,
  choisi,
  ajouterOuRetirer,
}: {
  concert: Concert;
  choisi: boolean;
  ajouterOuRetirer: (id: string) => void;
}) {
  return (
    <article className={"concert stage--" + concert.scene}>
      <div className="concert__time">
        {concert.jour} | {concert.debut} – {concert.fin}
      </div>
      <div className="concert__info">
        <h3 className="concert__artist">{concert.artiste}</h3>
        <span>{concert.style}</span>
        <span>{concert.scene}</span>
      </div>
      <button
        className="concert__action"
        onClick={() => ajouterOuRetirer(concert.id)}
      >
        {choisi ? "Retirer" : "Ajouter"}
      </button>
    </article>
  );
}

export default function App() {
  const [vue, setVue] = useState<Vue>("programme");
  const [jourChoisi, setJourChoisi] = useState<Jour | null>(null);
  const [selection, setSelection] = useState<string[]>([]);

  function ajouterOuRetirer(id: string) {
    if (selection.includes(id)) {
      setSelection(selection.filter((x) => x !== id));
    } else {
      setSelection([...selection, id]);
    }
  }

  function changerVue(v: Vue) {
    setVue(v);
    if (v === "programme") {
      setJourChoisi(null);
    }
  }

  const concertsDuJour = jourChoisi
    ? CONCERTS.filter((c) => c.jour === jourChoisi)
    : CONCERTS;
  const mesConcerts = CONCERTS.filter((c) => selection.includes(c.id));

  return (
    <div className="app">
      <Header vue={vue} changerVue={changerVue} nbSelection={selection.length}>
        {vue === "programme" && (
          <BoutonsJours jourChoisi={jourChoisi} choisirJour={setJourChoisi} />
        )}
      </Header>

      {vue === "programme" ? (
        <section className="program">
          {concertsDuJour.map((c) => (
            <BlocConcert
              key={c.id}
              concert={c}
              choisi={selection.includes(c.id)}
              ajouterOuRetirer={ajouterOuRetirer}
            />
          ))}
        </section>
      ) : (
        <section className="selection">
          {mesConcerts.length === 0 && <p>Aucun concert sélectionné.</p>}
          {mesConcerts.map((c) => (
            <BlocConcert
              key={c.id}
              concert={c}
              choisi={true}
              ajouterOuRetirer={ajouterOuRetirer}
            />
          ))}
        </section>
      )}
    </div>
  );
}