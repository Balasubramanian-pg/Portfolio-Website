import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Merges Tailwind CSS class names cleanly, resolving utility conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Prefixes root-relative static asset paths with NEXT_PUBLIC_BASE_PATH
 * so images work on GitHub Pages project subpaths (e.g. /Portfolio-Website).
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
