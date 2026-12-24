import { matchesSubject } from './subjectSearch.js';
import { keyOf, studySummary, uniqueTopics } from './homeStudy.js';

export function catalogue(topics, progress, saved) {
  const { subjects, next } = studySummary(progress, topics);
  const activity = new Map(subjects.map(row => [row.key, row]));
  const status = new Map(progress.map(row => [row.topic_id, row.status]));
  const groups = new Map();
  for (const row of uniqueTopics(topics,Object.fromEntries(status))) {
    const key = keyOf(row);
    if (!groups.has(key)) {
      const { subject, curriculum, level } = row;
      groups.set(key, { subject, curriculum, level, key, topics: [], activity: activity.get(key) });
    }
    groups.get(key).topics.push({ ...row, status: status.get(row.id) });
  }
  const guides = [...groups.values()].sort((a,b) => a.subject.localeCompare(b.subject)
    || a.curriculum.localeCompare(b.curriculum) || b.level.localeCompare(a.level));
  for (const guide of guides) {
    guide.topics.sort((a,b) => (a.topic_order ?? Infinity) - (b.topic_order ?? Infinity));
  }
  const current = saved?.step === 'notes' && groups.get(keyOf({ ...saved, curriculum: saved.filter }));
  const resume = current && current.topics.some(row => row.topic_name === saved.topic) ? saved : null;
  return { guides, resume, next };
}

export function filterGuides(guides, { board, level, mine, query }) {
  const term = query.trim().toLowerCase();
  return guides.filter(g => (!board || g.curriculum === board) && (!level || g.level === level)
    && (!mine || g.activity) && (matchesSubject(g.subject, term)
      || g.topics.some(t => t.topic_name.toLowerCase().includes(term))));
}

export function lessonFor(guide, topic, resume) {
  const { curriculum: filter, level, subject } = guide;
  if (resume?.topic === topic && resume.filter === filter && resume.level === level &&
      resume.subject === subject) return resume;
  return { filter, level, subject, topic, step: 'notes', y: 0 };
}
