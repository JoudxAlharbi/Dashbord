import "./App.css";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import Container from "./Container.JSX";
function App() {
  return (
    <div className="flex m-0 p-0  min-h-screen bg-white">
      <Sidebar />
      <div className="flex flex-col w-full">
        <Navbar />
        <Container />
      </div>
    </div>
  );
}

export default App;
