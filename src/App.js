import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import Shop from './routes/Shop';
import About from './routes/About';
import Success from './routes/Success';
import ScrollToTop from './components/ScrollToTop';

const App = () => (
  <div>
    <Router>
      <ScrollToTop />
      <Routes>
        <Route exact path="/" element={<About/>} />
        <Route exact path="/about" element={<About/>} />
        <Route exact path="/life-journal" element={<Shop/>} />
        <Route exact path="/success" element={<Success/>} />
      </Routes>
    </Router>
  </div>
);

export default App;
