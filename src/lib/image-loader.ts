/** Apunta a las versiones reducidas que genera scripts/build-images.mjs antes de cada build. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/^\/images\/(.+)\.webp$/, `/_img/$1-${width}.webp`);
}
