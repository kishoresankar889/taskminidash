import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./home";
import Nextpg from "./Nextpg";
import Midpage from "./Midpage";
import Back from "./Back";
import Next1 from "./nextpage/next1";
import Next2 from "./nextpage/next2";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/nextpg" element={<Nextpg />} />
      <Route path="/midpage" element={<Midpage />} />
      <Route path="/back" element={<Back />} />
      <Route path="/next1" element={<Next1 />} />
      <Route path="/next2" element={<Next2/>}/>
    </Routes>
  );
}

export default App;
