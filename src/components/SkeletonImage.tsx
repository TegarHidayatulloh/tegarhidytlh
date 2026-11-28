import React, { useState } from "react";

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  className = "",
  src,
  onLoad,
  onError,
  loading = "lazy",
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...rest}
      src={src}
      loading={loading}
      decoding="async"
      className={`skeleton-image${loaded ? "" : " is-loading"}${className ? ` ${className}` : ""}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
    />
  );
};
