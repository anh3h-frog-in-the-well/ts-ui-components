/* eslint-disable @next/next/no-img-element -- Keep this component framework-agnostic. */
import { type ImgHTMLAttributes, type Ref } from "react";

export type IconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  ref?: Ref<HTMLImageElement>;
  src: string;
};

export function Icon({ alt = "", ref, ...props }: IconProps) {
  return <img ref={ref} alt={alt} {...props} />;
}
