import React, { useEffect, useRef, useState } from 'react'

const App = () => {

  const [joke, setJoke] = useState({
    man1: "",
    man2: "",
    joke: "",
  })
  const intervalRef = useRef(null)
  async function fetchApi() {
    try {
      const res = await fetch("https://v2.jokeapi.dev/joke/Any")
      const data = await res.json()
      if (data.type === "twopart") {
        setJoke({
          man1: data.setup,
          man2: data.delivery,
          joke: ""
        })
      } else {

        setJoke({
          man1: "",
          man2: "",
          joke: data.joke
        })
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchApi()


  }, [])

  const autojoke = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      fetchApi()
    }, 7000);


  }

  const stopAuto = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

  }

  const jokeStyle = {
    background: "white",
    padding: "3rem",
    fontSize: '1.5rem',
    borderRadius: '.3rem',
    border: 'none'
  }
  const btn = {
    padding: '.5rem',
    margin: '1rem',
    borderRadius: '.3rem',
    border: 'none'

  }
  return (
    <div style={{ background: 'grey', height: '100vh' , textAlign:'center' }}>

      <h1 style={{paddingTop:'3rem'}} >Joke Generator Using Joke API</h1>

      <div style={{ padding: '50px' }} >

        <p style={joke.joke ? jokeStyle : {}}>{joke.joke}</p>

        <p style={joke.man1 ? jokeStyle : {}}>{joke.man1}</p> <br />

        <p style={joke.man2 ? jokeStyle : {}}>{joke.man2}</p> <br />

        <button style={btn} onClick={fetchApi}>click to next joke</button>

        <button style={btn} onClick={autojoke}>Auto play</button>
        <button style={btn} onClick={stopAuto}>Stop</button>
      </div>
    </div>
  )
}

export default App