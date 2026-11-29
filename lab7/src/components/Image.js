function Image({ src, alt, width, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <img src={src} alt={alt} width={width} />
    </a>
  );
}

export default Image;
