import CrystalScout from "./Components/crystal-scout";
import { useEffect, useState } from "react";
import "./index.css";
import Navbar from "./Components/Navbar";
import { ThemeProvider } from "./context/ThemeContext";
import Main from "./Components/Main";
import ScrollToTop from "./Components/scroll-to-top";
import Loading from "./Components/loading";
import Blogs from "./Components/blogs";
import Components from "./Components/components";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <div className="relative">
          {isLoading ? (
            <Loading />
          ) : (
            <>
              <Navbar />
              <CrystalScout />

              {/* Page Routing */}
              <Routes>
                <Route path="/" element={<Main children={undefined}  />} />
                <Route path="/blog" element={<Blogs />} />
                <Route path="/components" element={<Components />} />
              </Routes>

              <div className="absolute right-5 bottom-5">
                <ScrollToTop />
              </div>
            </>
          )}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
