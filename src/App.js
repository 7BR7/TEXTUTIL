import Navbar from './components/Navbar';
import About from './components/About';
import Textform from './components/Textform';
import Alert from './components/Alert';
import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

function App() {
  const [alert, setAlert] = useState(null);
  const [mode, setMode] = useState("light");

  const togglemode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#1a1a4e";
      document.body.style.color = "white";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  };

  const showAlert = (type, msg) => {
    setAlert({
      type,
      msg
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  return (
    <Router>
      <Navbar togglemode={togglemode} mode={mode} />

      <Alert alert={alert} />

      <div className="container my-3">
        <Routes>
          <Route
            path="/"
            element={
              <Textform
                heading="Enter the text here:"
                mode={mode}
                showAlert={showAlert}
              />
            }
          />

          <Route
            path="/about"
            element={<About mode={mode} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;