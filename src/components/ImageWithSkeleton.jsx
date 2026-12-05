
import { useState } from "react";

const ImageWithSkeleton = ({
  src,
  alt = "",
  className = "",
  containerClassName = "",
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Skeleton Loading */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 bg-slate-200 dark:bg-slate-800 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent animate-[shimmer_1.5s_infinite]" />
        </div>
      )}

      {/* Image */}
      {!hasError && src && (
        <img
          src={src}
          alt={alt}
          className={`${className}
            transform origin-center
            transition-all duration-500 ease-out
            hover:scale-110
          ${ isLoading ? "opacity-0" : "opacity-100" }`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
        />
      )}

      {/* Fallback jika gambar gagal dimuat */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400">
          <span className="text-sm">Image unavailable</span>
        </div>
      )}
    </div>
  );
};

export default ImageWithSkeleton;
