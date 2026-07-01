import type { Presence } from "../../types/domain";

interface AvatarProps {
  src: string;
  name: string;
  size?: "sm" | "md" | "lg";
  presence?: Presence;
}

export function Avatar({ src, name, size = "md", presence }: AvatarProps) {
  return (
    <span className={`avatar avatar-${size}`}>
      <img src={src} alt={name} />
      {presence && <span className={`presence presence-${presence}`} />}
    </span>
  );
}
