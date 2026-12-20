import "./Icon.css";
import icons from "../../../assets/icons.jsx";

/**
 * @typedef {import("react").SVGProps<SVGSVGElement> & {
 *   name: keyof typeof icons
 * }} IconProps
 */
/** @param {IconProps} props */
export default function Icon({ name, ...svgProps }) {
    const IconComponent = icons[name]

    return <IconComponent {...svgProps} />
}