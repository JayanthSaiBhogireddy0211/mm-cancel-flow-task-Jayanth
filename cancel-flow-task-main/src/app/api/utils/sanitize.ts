// tiny tag stripper to reduce XSS risk in free-text inputs
export function stripTags(input: string): string {
  return input.replace(/<[^>]*>/g, '').slice(0, 1000);
}
