"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Aplica a configuração global de animação do Motion.
 * `reducedMotion="user"` respeita a preferência do sistema: o conteúdo
 * nunca fica oculto e as animações de movimento são puladas.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
