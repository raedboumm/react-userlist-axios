import "./App.css";
import UserList from "./UserList";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>User Directory</h1>
        <p>Users fetched from the JSONPlaceholder API with axios</p>
      </header>
      <main className="App-main">
        <UserList />
      </main>
    </div>
  );
}

export default App;
