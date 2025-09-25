import React from "react";

export type Direction = "up" | "straight" | "left" | "right" | "back" | "down";

interface DirectionalArrowProps {
  direction: Direction;
  className?: string;
}

export const DirectionalArrow: React.FC<DirectionalArrowProps> = ({
  direction,
  className = "",
}) => {
  const baseClasses = `w-8 h-8 fill-current ${className}`;

  switch (direction) {
    case "up":
      return (
        <img
          src="/icons/upstair.svg"
          alt="Upstair Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    case "down":
      return (
        <img
          src="/icons/downstair.svg"
          alt="Downstair Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    case "straight":
      return (
        <img
          src="/icons/straight.svg"
          alt="Straight Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    case "left":
      return (
        <img
          src="/icons/left.svg"
          alt="Left Arrow Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    case "right":
      return (
        <img
          src="/icons/right.svg"
          alt="Right Arrow Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    case "back":
      return (
        <img
          src="/icons/back.svg"
          alt="Back Icon"
          className="w-8 h-8 hover:opacity-80"
        />
      );
    default:
      return null;
  }
};

export const DIRECTION_ORDER: Direction[] = [
  "up",
  "straight",
  "left",
  "right",
  "back",
  "down",
];
