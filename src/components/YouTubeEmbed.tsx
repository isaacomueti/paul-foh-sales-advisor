interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  className?: string;
}

const YouTubeEmbed = ({ videoId, title, className = "" }: YouTubeEmbedProps) => {
  return (
    <div className={`relative w-full aspect-video rounded-lg overflow-hidden border border-border shadow-lg ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
        loading="lazy"
      />
    </div>
  );
};

export default YouTubeEmbed;
