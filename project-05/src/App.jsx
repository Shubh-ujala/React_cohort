import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("idle");
  const [seconds, setSeconds] = useState(10);

  // const addData = () =>{
  //   setPosts([
  //     ...posts,
  //     "Shubh",
  //     "chaicode"
  //   ])
  // }

  useEffect(
    () => {
      //callback
      const timerId = setInterval(() => {
        setSeconds((curr) => Math.max(curr - 1, 0));
      }, 1000);

      return () => {
        //cleanup
        clearInterval(timerId);
      };
    },
    [] /*dependencyArray*/,
  );

  useEffect(() => {
    const controller = new AbortController();
    async function loadPost() {
      try {
        setStatus("Loading");
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
          { signal: controller.signal },
        );

        const data = response.json();
        setPosts(data);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    }
    loadPost();

    return () => {
      controller.abort();
    };
  }, []);

  // useEffect runs on component mount or depends on dependency array [variables]

  // if(status){
  //   return (
  //     <LoadingComponent/>
  //   )
  // }
  return (
    <>
      {/* <button onClick={addData}>Add Data</button> */}
      <div>
        <h1>useEffect</h1>
        <h1>{seconds}</h1>
      </div>
    </>
  );
}

export default App;


//freeapi.app