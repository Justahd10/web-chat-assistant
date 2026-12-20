import "./SkeletonScreen.css";

/**
 * @typedef {import("react").HTMLAttributes<HTMLDivElement> & {
 *   type: "circle" | "frame",
 *   variant: "primary" | "secondary" | "tertiary",
 *   animation?: "pulse" | "shinning"
 * }} SkeletonScreenProps
 */

/**
 * @param {SkeletonScreenProps} props
 * @returns {import("react").ReactElement}
 */
export default function SkeletonScreen({
  children,
  type,
  variant,
  animation,
  className,
  ...divProps
}) {
  let skeletonClass = `skl skl--${variant} skl--${type} `;

  if (animation === "shinning") {
    skeletonClass = skeletonClass + `skl--shinning skl--${variant}--shinning`;
  } else skeletonClass = skeletonClass + "skl--pulse";

  return (
    <div
      {...divProps}
      className={className ? `${skeletonClass} ${className}` : skeletonClass}
    >
      {children}
    </div>
  );
};