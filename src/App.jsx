import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';

const App = () => {
  return (
    <Router>
    
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<div>Shop Page</div>} />
        <Route path="/blog" element={<div>Blog Page</div>} />
        <Route path="/page" element={<div>Page</div>} />
        <Route path="/contact" element={<div>Contact Page</div>} />
      </Routes>
    </Router>
  );
};

export default App;