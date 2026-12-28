import type { CSSProperties } from "react";

interface SpriteProps {
  // all frames side by side in one png
  src: string;
  // one frame, in art pixels
  width: number;
  height: number;
  frames?: number;
  frameMs?: number;
  className?: string;
}

export function Sprite({
  src,
  width,
  height,
  frames = 1,
  frameMs = 110,
  className = "",
}: SpriteProps) {
  const style = {
    backgroundImage: `url("${src}")`,
    "--sprite-width": width,
    "--sprite-height": height,
    "--sprite-frames": frames,
    "--sprite-duration": `${frames * frameMs}ms`,
  } as CSSProperties;

  return <div aria-hidden="true" className={`sprite ${className}`} style={style} />;
}
