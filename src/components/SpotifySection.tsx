import React from "react";
import { ArrowUpRight, Disc3, Music } from "lucide-react";

interface SpotifyTrackItem {
  id: string;
  label: string;
  title: string;
  embedSrc: string;
  openUrl: string;
}

const SPOTIFY_ITEMS: SpotifyTrackItem[] = [
  {
    id: "sekian-terima-kasih",
    label: "Sekian, Terima Kasih",
    title: "Spotify: Sekian, Terima Kasih — Lealona & The Jeblogs",
    embedSrc:
      "https://open.spotify.com/embed/track/41jLKrK1nJisuz8JJ2t09Y?utm_source=generator&theme=0",
    openUrl: "https://open.spotify.com/track/41jLKrK1nJisuz8JJ2t09Y",
  },
  {
    id: "hindia-mix",
    label: "Hindia Mix",
    title: "Spotify: Hindia Mix",
    embedSrc:
      "https://open.spotify.com/embed/playlist/37i9dQZF1EIXn3r6q9iqSL?utm_source=generator&theme=0",
    openUrl: "https://open.spotify.com/playlist/37i9dQZF1EIXn3r6q9iqSL",
  },
  {
    id: "avenged-sevenfold",
    label: "Avenged Sevenfold",
    title: "Spotify: This Is Avenged Sevenfold",
    embedSrc:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO09Ahq0?utm_source=generator&theme=0",
    openUrl: "https://open.spotify.com/playlist/37i9dQZF1DZ06evO09Ahq0",
  },
];

export const SpotifySection: React.FC = () => {
  return (
    <section className="spotify-section" aria-labelledby="spotify-title">
      <div className="spotify-card">
        <div className="spotify-copy">
          <div className="spotify-badge">
            <Disc3 size={14} />
            <span>NOW ON ROTATION</span>
          </div>
          <h2 id="spotify-title">
            A little music.
            <br />
            <span>A lot of ideas.</span>
          </h2>
          <p className="spotify-description">
            Musik yang menemani proses saya merancang sistem web, menata infrastruktur jaringan,
            hingga mengeksplorasi desain visual — mulai dari <strong>Sekian, Terima Kasih</strong>,{" "}
            <strong>Hindia</strong>, hingga <strong>Avenged Sevenfold</strong>.
          </p>
          <div className="spotify-links">
            {SPOTIFY_ITEMS.map((item) => (
              <a
                key={item.id}
                className="spotify-open-link"
                href={item.openUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Music size={15} />
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="spotify-player-frame spotify-player-stack">
          {SPOTIFY_ITEMS.map((item) => (
            <div key={item.id} className="spotify-embed-slot">
              <iframe
                className="spotify-embed spotify-embed--compact"
                title={item.title}
                src={item.embedSrc}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
