import { useState } from 'react'

function InputPreview() {
  const [text, setText] = useState('')

  return (
    <div className="card">
      <h3 className="card-title">Input Handling</h3>

      <div className="form-group">
        <label className="form-label">Type here:</label>
        <input
          type="text"
          className="form-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />
      </div>

      <div className="form-group">
        <label className="form-label">Live Preview:</label>
        <textarea className="form-textarea" value={text} readOnly />
      </div>

      <p><b>Characters: {text.length}</b></p>
    </div>
  )
}

export default InputPreview
