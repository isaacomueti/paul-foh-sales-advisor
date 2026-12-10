interface SpotifyEmbedProps {
  showId?: string;
  episodeId?: string;
  type?: "show" | "episode";
  height?: number;
  className?: string;
}

const SpotifyEmbed = ({
  showId = "2MeWvCcxe5CySYr8c4Q5sF",
  episodeId,
  type = "show",
  height = 352,
  className = "",
}: SpotifyEmbedProps) => {
  const embedUrl =
    type === "episode" && episodeId
      ? `https://open.spotify.com/embed/episode/${episodeId}?utm_source=generator&theme=0`
      : `https://open.spotify.com/embed/show/${showId}?utm_source=generator&theme=0`;

  return (
    <div className={`rounded-lg overflow-hidden border border-border ${className}`}>
      <iframe
        src={embedUrl}
        width="100%"
        height={height}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-lg"
        title="Paul Foh Podcast on Spotify"
      />
    </div>
  );
};

export default SpotifyEmbed;
