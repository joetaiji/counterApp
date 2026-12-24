
const Viewer = ({ count }) => {
  return (
    <div className="viewer">
      <p className="viewer-label">현재 카운트</p>
      <output className="viewer-count">
        <span className="viewer-ghost" aria-hidden="true">{'8'.repeat(String(count).length)}</span>
        <span>{count}</span>
      </output>
    </div>
  )
}

export default Viewer
