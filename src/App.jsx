import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Feedback from "./pages/Feedback";

const initialCourses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn fundamentals of React.js",
    videoUrl: "https://www.youtube.com/embed/dGcsHMXbSOA",
    progress: 0,
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Deep dive into JS concepts",
    videoUrl: "https://www.youtube.com/embed/2Ji-clqUYnA",
    progress: 0,
  },
  {
    id: 3,
    title: "Fullstack Web Development",
    description: "Build apps with React and Node.js",
    videoUrl: "https://www.youtube.com/embed/Oe421EPjeBE",
    progress: 0,
  },
  {
    id: 4,
    title: "CSS Flexbox & Grid",
    description: "Master layout techniques with CSS.",
    videoUrl: "https://www.youtube.com/embed/JJSoEo8JSnc",
    progress: 0,
  },
  {
    id: 5,
    title: "Node.js API Development",
    description: "Build RESTful APIs with Node.js and Express.",
    videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE",
    progress: 0,
  },
];

function App() {
  const [courses, setCourses] = useState(initialCourses);

  const updateProgress = (id, progress) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, progress } : c))
    );
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses courses={courses} />} />
            <Route
              path="/course/:id"
              element={<CourseDetail courses={courses} onProgressUpdate={updateProgress} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
