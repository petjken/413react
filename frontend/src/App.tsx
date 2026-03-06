
import './App.css'

import teamsData from './CollegeBasketballTeams.json';

function Welcome(){
  return <h1>2026 March Madness Teams</h1>;
}

function Team({school, name, city, state}: {school: string; name:string; city: string; state:string}) {
  
  return (

    
    <div className="team-card">
      <img />
      <h2>School Name: {school}</h2>
      <h2>Mascot: {name}</h2>
      <h2>Location: {city},{state}</h2>

    </div>
  );
}

function TeamList() {
  const teamNames = teamsData.teams
  return (
    <div className="team-list">
    
    {
     teamNames.map((singleTeam: any, index:number)=>(
        <Team key={index}{...singleTeam} />
      ))
    }
    </div>

  
    

  );
}

function App() {
  
 

  return (
    <>
      <Welcome/>
      <TeamList/>
    </>
  )
}

export default App;
