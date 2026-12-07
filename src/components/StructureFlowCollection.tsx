"use client";

import React from "react";
import { OrbitalSphereBackground, type OrbitalSphereBackgroundProps } from "../shaders/orbital-sphere/OrbitalSphereBackground";
import "../shaders/threeui.css";

export type StructureFlowCollectionProps = OrbitalSphereBackgroundProps & {
  variant?: "orbital-sphere" | string;
};

export function StructureFlowCollection({
  variant = "orbital-sphere",
  ...props
}: StructureFlowCollectionProps) {
  if (variant === "orbital-sphere") {
    return <OrbitalSphereBackground {...props} />;
  }

  return <OrbitalSphereBackground {...props} />;
}
