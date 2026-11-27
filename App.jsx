import Welcome from './components/Welcome';
import Person from './components/person';
export default function App() {
  return (  
    <div>
      <Welcome />
      <hr/>
      <Person name="John Doe" age={30} />    
    </div>
  );
}