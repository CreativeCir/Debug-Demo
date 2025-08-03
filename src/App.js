import { useState } from 'react';
import './App.css';

// Fixed: Define Profile BEFORE App since App uses it
const Profile = ({ user }) => {
  return (
    <div className="profile">
      <h2>{user.name}</h2>
      <p>Bio: {user.bio}</p>
    </div>
  );
};

function App() {
  const [showProfile, setShowProfile] = useState(true);
  const [user] = useState({
    name: "Jane Smith",
    bio: "Frontend developer with 5 years of experience" // ✅ Correct key name
  });

  const toggleProfile = () => {
    setShowProfile(prev => !prev); // ✅ Correct state update
  };

  // Fixed: Moved Counter inside App to fix hooks order
  const Counter = () => {
    const [count, setCount] = useState(0); // ✅ Now properly inside component

    const increment = () => {
      setCount(prevCount => prevCount + 1);
    };

    return (
      <div className="counter">
        <h3>Counter: {count}</h3>
        <button onClick={increment}>Increment</button>
      </div>
    );
  };

  return (
    <div className="App">
      <h1>Debugging Demo</h1>
      <Counter /> {/* Now properly defined */}
      
      <button onClick={toggleProfile}>
        {showProfile ? 'Hide Profile' : 'Show Profile'}
      </button>
      
      {showProfile && <Profile user={user} />}
    </div>
  );
}

 export default App;