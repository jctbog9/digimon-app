import logo from './logo.svg';

import { useState, useEffect } from 'react';

function App() {
  const [ launches, setLaunches ] = useState([])

  useEffect(() => {
    fetch('https://digimon-api.vercel.app/api/digimon')
    .then((response) => {
      return response.json()
    })
    .then((data) => {
      setLaunches(data)
    })
  }, [])

  return (
    <div className="App">
      <ul>
        {launches.map((launch, idx) => {
          return (
            <>
              <li key={idx}>{launch.name}</li>
              <img src={launch.img}></img>
            </>
          )
        })}
      </ul>
    </div>
  );
}

export default App;
