// Keep boards and levels separate, even if subject names match.
export function keyOf(row) {
  return JSON.stringify([row.curriculum, row.level, row.subject]);
}

export async function allRows(query) {
  const rows = [];
  const size = 500;
  while (true) {
    const { data, count, error } = await query().range(rows.length, rows.length + size - 1);
    if (error || !data) return null;
    rows.push(...data);
    if (count == null ? data.length < size : rows.length >= count) return rows;
    if (!data.length) return null;
  }
}

// Duplicate syllabus rows may already carry progress. Pick the strongest
// recorded state for display. Leave the original ids and database untouched.
export function uniqueTopics(rows, status={}) {
  const byName=new Map()
  const rank=row=>({done:2,in_progress:1}[status[row.id]] || 0)
  for(const row of rows) {
    const key=JSON.stringify([keyOf(row),row.topic_name ?? row.id])
    const old=byName.get(key)
    if(!old || rank(row)>rank(old) || (rank(row)===rank(old) && row.id<old.id)) {
      byName.set(key,old?{...row,topic_order:old.topic_order??row.topic_order}:row)
    }
  }
  return [...byName.values()]
}

export function studySummary(progress, topics) {
  topics=uniqueTopics(topics,Object.fromEntries(progress.map(p=>[p.topic_id,p.status])))
  const activity = new Map(progress.map(item => [item.topic_id, item]));
  const groups = new Map();
  for (const topic of topics) {
    const key = keyOf(topic);
    if (!groups.has(key)) {
      const { curriculum, level, subject } = topic;
      groups.set(key, { key, subject, curriculum, level, total: 0, done: 0, pending: 0, last: 0 });
    }
    const group = groups.get(key);
    const item = activity.get(topic.id);
    group.total++;
    if (item?.status === 'done') group.done++;
    if (item?.status === 'in_progress') group.pending++;
    if (['done', 'in_progress'].includes(item?.status)) {
      group.last = Math.max(group.last, Date.parse(item.updated_at) || 0);
    }
    if (item?.status === 'done') continue;
    const order = topic.topic_order ?? Infinity;
    if (item?.status === 'in_progress') {
      const stamp = Date.parse(item.updated_at) || 0;
      if (!group.current || stamp > group.current.stamp) group.current = { name: topic.topic_name, stamp };
    }
    if (!group.next || order < group.next.order) group.next = { name: topic.topic_name, order };
  }
  const subjects = [...groups.values()].filter(row => row.done + row.pending > 0)
    .sort((a,b) => b.last - a.last || a.subject.localeCompare(b.subject));
  const focus = subjects.filter(row => row.current).sort((a,b) => b.current.stamp - a.current.stamp)[0]
    || subjects.find(row => row.next);
  return {
    subjects,
    done: subjects.reduce((total, row) => total + row.done, 0),
    total: subjects.reduce((total, row) => total + row.total, 0),
    next: focus && {
      subject: focus.subject, filter: focus.curriculum, level: focus.level,
      topic: (focus.current || focus.next).name, step: 'notes', y: 0,
      inProgress: Boolean(focus.current),
    },
  };
}

export function practiceChoice(tests, lesson, subjects, attempts) {
  const courses = subjects.map(keyOf);
  if (lesson) courses.unshift(keyOf({ ...lesson, curriculum: lesson.filter }));
  const taken = new Set(attempts.map(row => row.test_id));
  return tests.filter(test => test.questions?.[0]?.count > 0 && test.duration_minutes > 0 && courses.includes(keyOf(test)))
    .sort((a,b) => courses.indexOf(keyOf(a)) - courses.indexOf(keyOf(b))
      || Number(taken.has(a.id)) - Number(taken.has(b.id)) || a.title.localeCompare(b.title))[0];
}

export function nextAward(locked, values) {
  const units = {
    topics_done: 'topics', subjects_studied: 'subjects', tests_taken: 'tests', test_passed: 'best score',
  };
  return locked.flatMap(badge => {
    const type = badge.condition_type;
    const goal = Number(badge.condition_value);
    const current = values[type];
    if (!Object.hasOwn(units, type) || !Number.isFinite(current) || !(goal > current)) return [];
    const label = type === 'test_passed' ? current + '% of ' + goal + '% best score'
      : current + ' of ' + goal + ' ' + units[type];
    return [{badge, label, fraction: current / goal}];
  }).sort((a,b) => b.fraction - a.fraction || a.badge.condition_value - b.badge.condition_value)[0];
}
