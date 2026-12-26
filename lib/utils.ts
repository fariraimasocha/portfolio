import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Every MDX file opens with an H1. The page header already shows a title, so the
// H1 becomes the longer, descriptive heading and the rest is the body.
export function splitHeading(content: string) {
  const match = content.match(/^\s*# (.+)\r?\n/)
  return match
    ? { heading: match[1].trim(), body: content.slice(match[0].length) }
    : { heading: undefined, body: content }
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US',
    {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }
  )
}