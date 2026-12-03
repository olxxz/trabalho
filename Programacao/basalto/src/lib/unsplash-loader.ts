// Unsplash's CDN resizes on the fly, so next/image skips its own optimizer.
export default function unsplashLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return `${src}?w=${width}&q=${quality ?? 75}&auto=format&fit=crop`;
}
