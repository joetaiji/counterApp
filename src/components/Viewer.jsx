
const Viewer = ({ count }) => {
  return (
    <div className="viewer">
      <p className="viewer-label">현재 카운트</p>
      <output className="viewer-count">{count}</output>
    </div>
  )
}

export default Viewer
