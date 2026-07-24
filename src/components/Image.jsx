function Image({ src, width, alt = "Cartoon image", topAligned = false }) {
  const className = topAligned
    ? "cartoon-image cartoon-image--top"
    : "cartoon-image";
  return <img className={className} src={src} alt={alt} width={width} />;
}

export default Image;
