// Image: renders one character card in the gallery grid.
// Input props:
//   src        (module import, required) - image file to display
//   width      (number, required)        - render width in pixels
//   alt        (string, default "Cartoon image") - accessible alt text
//   topAligned (boolean, default false)  - crop from the top instead of
//                                          the center, for tall portraits
// Output: a single <img> element with the appropriate crop class applied.
function Image({ src, width, alt = "Cartoon image", topAligned = false }) {
  // className: CSS class string for the <img>. Adds the top-crop
  // modifier class only when topAligned is true, otherwise just the
  // base card styling.
  const className = topAligned
    ? "cartoon-image cartoon-image--top"
    : "cartoon-image";
  return <img className={className} src={src} alt={alt} width={width} />;
}

export default Image;
