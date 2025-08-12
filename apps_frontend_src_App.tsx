import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import DefaultLocation from "./pages/DefaultLocation";
import Main from "./pages/Main";
import RideRating from "./pages/RideRating";
import TripHistory from "./pages/TripHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/default-location" element={<DefaultLocation />} />
        <Route path="/main" element={<Main />} />
        <Route path="/rating" element={<RideRating />} />
        <Route path="/history" element={<TripHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;