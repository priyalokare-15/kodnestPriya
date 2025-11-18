// App.jsx
import Home from './Components/Home'
//import Counter from './Counter';
export default function App() {
  let fname = "Priya";
  let age = 21;
  return (
    <div>
      <h1>Welcome</h1>
      <Home name={fname} age={age} />
    
    </div>
  )
}




