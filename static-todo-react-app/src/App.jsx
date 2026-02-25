import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ProfileContainer from './components/ProfileContainer.jsx'
import './App.css'

const userProfiles = [
  {name: 'John', age: 25, bio: 'Steals milk cartons for fun.'},
  {name: 'Mike', age: 30, bio: `Knows all the words to the song "Tequila."`},
  {name: 'Regina', age: 32, bio: 'Forgot how leap years work.'}
]

function App() {

  return (
    <div>
      <h1>User Profiles</h1>
      <ProfileContainer userProfiles={userProfiles}/>
    </div>
  )
}

export default App
