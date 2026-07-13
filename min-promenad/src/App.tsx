// App.js
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './home/Home';
import Upload from './upload/Upload';

function App() {
  return (
    <Router>
      <nav>
        {/* <Link to="/">Hem</Link> | <Link to="/about">Om oss</Link> */}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </Router>
  );
}

export default App;