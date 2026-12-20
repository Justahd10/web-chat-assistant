import { useEffect, useRef } from "react"
import "./LazyComponent.css";

/**
 * @typedef {import("react").HTMLAttributes<HTMLDivElement>} LazyComponentProps
 */

/** @param {LazyComponentProps} props */
export default function LazyComponent({
  children,
  className,
  ...divProps
}) {
  const el = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entrys) => {
      entrys.forEach(element => {
        if (element.isIntersecting) {
          element.target.classList.replace("not-visible", "visible");

        } else element.target.classList.replace("visible", "not-visible");
      })
    })

    observer.observe(el.current);

    return () => observer.disconnect()
  }, [])

  return (
    <div
      {...divProps}
      className={className
        ? `not-visible lazy-component ${className}`
        : "not-visible lazy-component"}
      ref={el}
    >
      {children}
    </div>
  )
}
