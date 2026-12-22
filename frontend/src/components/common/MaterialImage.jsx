export default function MaterialImage({ src, alt, className = "" }) {
  return (
    <div className={`relative isolate aspect-[4/3] overflow-hidden rounded-[2%] ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
        loading="lazy"
      />
      <img
        src={src}
        alt={alt}
        className="relative h-full w-full object-contain p-2 sm:p-3"
        loading="lazy"
      />
    </div>
  );
}