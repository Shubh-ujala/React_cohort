import { useState } from "react";
import "./App.css";
import AvatarCard from "./components/AvatarCard.jsx";
// id , name , role , power , initials
const avatars = [
  {
    id: 1,
    name: "Tony Stark",
    role: "Iron Man",
    power: "Genius-level intellect",
    initials: "TS",
  },
  {
    id: 2,
    name: "Steve Rogers",
    role: "Captain America",
    power: "Super soldier strength",
    initials: "SR",
  },
  {
    id: 3,
    name: "Thor Odinson",
    role: "God of Thunder",
    power: "Lightning control",
    initials: "TO",
  },
];
// props is object
function Shell({ title, children }) {
  return (
    <section>
      <p>Reusable shell</p>
      <h2>{title}</h2>
      {children}
      <p>this is for testing</p>
    </section>
  );
}


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Children in react</h1>
      <Shell title="Batman" >
          <h1>this is inside shell</h1>
          <p>this is also inside shell</p>
      </Shell>
      <h2>Hello from shubh</h2>
      <section>
        {avatars.map((avatar) => (
          <AvatarCard 
          key={avatar.id}
          level={avatar.id == 1 ? 'Captain' : undefined}
          avatar={avatar} />
        ))}
      </section>
    </>
  );
}

export default App;
