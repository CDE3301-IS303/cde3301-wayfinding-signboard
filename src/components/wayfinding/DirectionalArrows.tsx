import React from "react";

export type Direction =
  | "here"
  | "up"
  | "straight"
  | "left"
  | "right"
  | "back"
  | "down";

interface DirectionalArrowProps {
  direction: Direction;
  className?: string;
}

export const DirectionalArrow: React.FC<DirectionalArrowProps> = ({
  direction,
  className = "",
}) => {
  const commonProps = {
    className: `hover:opacity-80 ${className}`,
  };

  switch (direction) {
    case "here":
      return <img src="/icons/here.svg" alt="Here Icon" {...commonProps} />;
    case "up":
      return (
        <img src="/icons/upstair.svg" alt="Upstair Icon" {...commonProps} />
      );
    case "down":
      return (
        <img src="/icons/downstair.svg" alt="Downstair Icon" {...commonProps} />
      );
    case "straight":
      return (
        <img src="/icons/straight.svg" alt="Straight Icon" {...commonProps} />
      );
    case "left":
      return (
        <img src="/icons/left.svg" alt="Left Arrow Icon" {...commonProps} />
      );
    case "right":
      return (
        <img src="/icons/right.svg" alt="Right Arrow Icon" {...commonProps} />
      );
    case "back":
      return <img src="/icons/back.svg" alt="Back Icon" {...commonProps} />;
    default:
      return null;
  }
};

export const DIRECTION_ORDER: Direction[] = [
  "here",
  "up",
  "straight",
  "left",
  "right",
  "back",
  "down",
];
