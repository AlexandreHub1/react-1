const title = "Hello World 🈹"
const style = {color: "crimson", backgroundColor: "purple"}
const todos = [
  'Couleur rouge 🔴',
  'Couleur jaune 🟡',
  'Couleur bleue 🔵'
]
const page = {color: "gold", backgroundColor: "orange"}
const btn = {color: "navy", backgroundColor: "forestgreen"}

function App() {

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    alert("You clicked the title")
  }

  return <>
  <h1 onClick={handleClick} id="title" className="title" style={style}>{title}</h1>
  <p className="page" style={page}>Ceci  est une page web 🔴</p>
  <button className="btn" style={btn}>Start 🟣</button>
  <ul>
    {todos.map(todo => (<li>{todo}</li>))}
  </ul>
  </>
}

export default App
