import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h3 className="card-title">Counter App</h3>
      <div className="counter-number">{count}</div>
      <div className="counter-buttons">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Increase (+)</button>
        {count > 0 && (
          <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>Decrease (-)</button>
        )}
      </div>
    </div>
  )
}

export default Counter
