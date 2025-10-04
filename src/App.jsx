import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Root from "./components/Root";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
