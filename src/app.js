import { useEffect } from "react";

function App() {

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/")
      .then(response => response.json())
      .then(data => {
        console.log(data);
      });
  }, []);

  return (
    <div>
      <h1>Waste Management</h1>
    </div>
  );
}

export default App;