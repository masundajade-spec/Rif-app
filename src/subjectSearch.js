export function matchesSubject(subject, query) {
  const normalize = text => text.trim().toLowerCase().replace(/\bmaths?\b/g, 'mathematics')
  return normalize(subject).includes(normalize(query))
}
