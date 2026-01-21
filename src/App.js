import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Me from "./pages/Me";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* UBAH BAGIAN INI */}
        {/* Dari "/me" menjadi "/info" atau apapun yang kamu mau */}
        <Route path="/info" element={<Me />} /> 
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;