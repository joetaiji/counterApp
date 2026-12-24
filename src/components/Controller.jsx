const Controller = ({ onClickButton, onClickReset }) => {
  return (
    <div className="controller">
      <button className="controller-button" onClick={() => onClickButton(-1)}>-1</button>
      <button className="controller-button" onClick={() => onClickButton(-10)}>-10</button>
      <button className="controller-button" onClick={() => onClickButton(-100)}>-100</button>
      <button className="controller-button is-plus" onClick={() => onClickButton(100)}>+100</button>
      <button className="controller-button is-plus" onClick={() => onClickButton(10)}>+10</button>
      <button className="controller-button is-plus" onClick={() => onClickButton(1)}>+1</button>
      <button className="controller-button is-reset" onClick={onClickReset}>AC</button>
    </div>
  )
}

export default Controller
