import { images } from "@/lib/images";

type ImageMosaicProps = {
  className?: string;
};

export default function ImageMosaic({ className = "" }: ImageMosaicProps) {
  return (
    <img
      src={images.testimonialsMosaic}
      alt="Mosaico de fotos de viajantes gay no Rio de Janeiro"
      width={680}
      height={590}
      className={`block h-auto w-full max-w-[680px] ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}
