const Controller = ({ onClickButton, onClickReset }) => {
  return (
    <div className="controller">
      <button className="controller-button is-reset" onClick={onClickReset}>AC</button>
      <button className="controller-button" onClick={() => onClickButton(-1)}>−</button>
      <button className="controller-button is-plus" onClick={() => onClickButton(1)}>+</button>
    </div>
  )
}

export default Controller
