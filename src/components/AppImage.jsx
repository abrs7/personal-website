import React from 'react';

const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}assets/images/no_image.png`;

function Image({
  src,
  alt = "Image",
  className = "",
  ...props
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = FALLBACK_IMAGE;
      }}
      {...props}
    />
  );
}

export default Image;
