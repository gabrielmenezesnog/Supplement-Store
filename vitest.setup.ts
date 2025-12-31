import "@testing-library/jest-dom";
import React from "react";
import { vi } from "vitest";

type NextImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
};

vi.mock("next/image", () => ({
  default: ({ fill: _fill, ...props }: NextImageProps) => {
    void _fill;
    return React.createElement("img", props);
  },
}));
