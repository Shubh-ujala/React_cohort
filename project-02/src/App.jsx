import { useState } from 'react'
import './App.css'

const shows = [
  {
    id:1,
    title:'hey this is first member',
    time:'10:00PM',
    hall:"hall-1"
  },
  {
    id:2,
    title:'hey this is second member',
    time:'08:00PM',
     hall:"hall-2"
  }
]
// const name = ['shubh'];
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <h1>hello</h1>
        <section className='grid' style={{display:'flex', justifyContent:'center', gap:
        '10px'}}>
          {shows.map((show)=> (
            <article>
              <div className="tag">{show.hall}</div>
              <h3>{show.title}</h3>
              <div className="muted">{show.time}</div>
            </article>
          ))}
        </section>
    </div>
  )
}

export default App
