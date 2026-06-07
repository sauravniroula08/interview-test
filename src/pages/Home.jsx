import Counter from '../components/Counter'
import InputPreview from '../components/InputPreview'
import Todo from '../components/Todo'

function Home() {
  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Home</h2>
      <div className="home-grid">
        <Counter />
        <InputPreview />
        <Todo />
      </div>
    </div>
  )
}

export default Home
