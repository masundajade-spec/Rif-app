export function CourseFilters({ board, level, onBoard, onLevel, allowAll = false }) {
  return <div className="course-filters">
    <label>Curriculum
      <select value={board} onChange={e => onBoard(e.target.value)}>
        {allowAll && <option value="">All curricula</option>}
        <option>ZIMSEC</option><option>Cambridge</option>
      </select>
    </label>
    <label>Level
      <select value={level} onChange={e => onLevel(e.target.value)}>
        {allowAll && <option value="">All levels</option>}
        <option>O-Level</option><option>A-Level</option>
      </select>
    </label>
  </div>
}
