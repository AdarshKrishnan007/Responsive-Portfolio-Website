import "./App.css";
import Home from "./components/pages/home";
import Navbar from "./components/navigation/navbar";
import About from "./components/pages/about";
import Contact from "./components/pages/contact";
import Project from "./components/pages/Project";
import Education from "./components/pages/education";
import Footer from "./components/navigation/footer";
import ProjectDetail from "./components/pages/ProjectDetails";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

function AppWrapper() {
  const location = useLocation();
  const isProjectDetailPage = location.pathname.startsWith("/projects/");

  return (
    <div className="App">
      {!isProjectDetailPage && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Education />
              <Project />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
