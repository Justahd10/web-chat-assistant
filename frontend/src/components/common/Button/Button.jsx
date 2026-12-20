import "./Button.css";

const radiusValues = {
  primary: { borderRadius: "5px" },
  secondary: { borderRadius: "9999px" },
};

/**
 * @typedef {import("react").ButtonHTMLAttributes & {
 *  onClick: import("react").MouseEventHandler<HTMLButtonElement>,
 *  variant: "primary" | "secondary"
 * }} ButtonProps
 */
/** @param {ButtonProps} props */
export default function Button({ children, variant, onClick, ...props }) {
  const style = { ...radiusValues[variant] };

  return (
    <button
      {...props}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
}
