import { Routes, Route } from "react-router-dom";
import Intro from "./pages/Intro/Intro.jsx";
import Onbording from "./pages/Onbording/Onbording.jsx";
import HomeScreen from "./pages/HomeScreen/HomeScreen.jsx";
import AddTask from "./pages/AddTask/AddTask.jsx";
import Planner from "./pages/Planner/Planner.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route path="/Intro" element={<Intro />} />
      <Route path="/Onbording" element={<Onbording />} />
      <Route path="/HomeScreen" element={<HomeScreen />} />
      <Route path="/AddTask" element={<AddTask />} />
      <Route path="/Planner" element={<Planner />} />
    </Routes>
  );
}

export default App;




