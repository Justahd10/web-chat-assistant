import Button from "./Button.jsx";
import useEmblaCarousel from "embla-carousel-react";
import { useState, useContext, createContext, useEffect } from "react";
import "./Carousel.css";

/** @typedef {import("react").HTMLAttributes<HTMLDivElement>} CarouselRootProps */

/**
 * @typedef {Omit<import("react").ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
 *   type: "prev" | "next"
 * }} CarouselTogglerProps
 */

/**
 * @typedef {import("react").ButtonHTMLAttributes<HTMLButtonElement> & {
 *   snapIndex: number
 * }} CarouselDotProps
 */

const CarouselContext = createContext();

function CarouselRoot({ children, className, ...divProps }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const goTo = (index) => emblaApi?.scrollTo(index);
  const setupSnaps = (emblaApi) => setScrollSnaps(emblaApi.scrollSnapList());

  useEffect(() => {
    if (!emblaApi) return;

    setupSnaps(emblaApi);
    emblaApi.on("reinit", setupSnaps);
  }, [emblaApi]);

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  const carouselClass = className ? "carousel " + className : "carousel";

  return (
    <CarouselContext.Provider
      value={{
        goToPrev,
        goToNext,
        emblaRef,
        scrollSnaps,
        goTo,
      }}
    >
      <div {...divProps} className={carouselClass}>{children}</div>
    </CarouselContext.Provider>
  );
}

/** @param {CarouselTogglerProps} props */
function CarouselToggler({ type, children, className, onClick, ...buttonProps }) {
  const { goToNext, goToPrev } = useContext(CarouselContext);
  const togglerClassName = type === "prev" ? "carousel-prev" : "carousel-next";

  function handleOnClick(event) {
    type === "prev" ? goToPrev() : goToNext();
    onClick?.(event);
  }

  return (
    <Button
      {...buttonProps}
      className={className
        ? `${togglerClassName} ${className}`
        : togglerClassName}
      onClick={handleOnClick}
    >
      {children}
    </Button>
  );
}

/** @param {CarouselDotProps} props */
function CarouselDot({ children, snapIndex, onClick, ...buttonProps }) {
  const { goTo } = useContext(CarouselContext);

  return (
    <Button
      {...buttonProps}
      onClick={(event) => {
        goTo(snapIndex);
        onClick?.(event);
      }}
    >
      {children}
    </Button>
  )
}

/** @param {import("react").HTMLAttributes<HTMLDivElement>} props */
function CarouselContent({ children, className, ...divProps }) {
  const { emblaRef } = useContext(CarouselContext);

  return (
    <div
      {...divProps}
      className={className ? `viewport ${className}` : "viewport"}
      ref={emblaRef}
    >
      <div className="container">{children}</div>
    </div>
  );
}

/** @param {import("react").HTMLAttributes<HTMLDivElement>} props */
function CarouselSlide({ children, className, ...divProps }) {
  return (
    <div
      {...divProps}
      className={className ? `slide ${className}` : "slide"}
    >
      {children}
    </div>
  );
}

export default {
  Root: CarouselRoot,
  Content: CarouselContent,
  Slide: CarouselSlide,
  Toggler: CarouselToggler,
  Dot: CarouselDot
};
