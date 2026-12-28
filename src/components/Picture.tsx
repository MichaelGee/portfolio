import type { Img } from '../content/site';

type Props = {
  img: Img;
  sizes: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /** Pixel widths that exist on disk for this image. */
  widths?: [number, number];
};

/** AVIF with a WebP fallback, two widths each, produced by scripts/optimize-images.mjs. */
export function Picture({ img, sizes, className, width = 1600, height = 1000, priority, widths = [800, 1600] }: Props) {
  const set = (ext: string) => widths.map((w) => `${img.base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${img.base}-${widths[1]}.webp`}
        alt={img.alt}
        width={width}
        height={height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
      />
    </picture>
  );
}
