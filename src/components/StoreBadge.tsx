type StoreBadgeProps = {
  store: "play" | "apple";
};

export default function StoreBadge({ store }: StoreBadgeProps) {
  const isPlayStore = store === "play";

  return (
    <a
      className="app-store-badge"
      href="#download"
      aria-label={
        isPlayStore ? "Get it on Google Play" : "Download on the App Store"
      }
    >
      {isPlayStore ? (
        <svg viewBox="0 0 24 26" aria-hidden="true">
          <path d="M2.2 1.8v22.4L14.1 13 2.2 1.8Z" fill="#42c7f4" />
          <path d="m2.2 1.8 15.1 8.7-3.2 2.5L2.2 1.8Z" fill="#36d37c" />
          <path d="m2.2 24.2 15.1-8.7-3.2-2.5L2.2 24.2Z" fill="#3189ff" />
          <path
            d="m17.3 10.5 3.9 2.2c1.1.6 1.1 1.5 0 2.1l-3.9 2.2-4.1-4.1 4.1-2.4Z"
            fill="#ffcf45"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 28" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.2 14.9c0-2.7 2.2-4 2.3-4.1a5 5 0 0 0-3.9-2.1c-1.6-.2-3.1 1-3.9 1-.8 0-2-.9-3.4-.9a5.1 5.1 0 0 0-4.3 2.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.2-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.6-1-2.6-3.9ZM15.5 6.9a5 5 0 0 0 1.2-3.5 5.1 5.1 0 0 0-3.3 1.7 4.7 4.7 0 0 0-1.2 3.4 4.3 4.3 0 0 0 3.3-1.6Z"
          />
        </svg>
      )}
      <span>
        <small>{isPlayStore ? "GET IT ON" : "Download on the"}</small>
        <strong>{isPlayStore ? "Google Play" : "App Store"}</strong>
      </span>
    </a>
  );
}
