import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "../components/index.js";
import { Home, About, Industries, Products, Blog, ContactUs } from "../pages/index.js";
import ScrollToTop from '../util/ScrollToTop.jsx';

export default function AppRouter() {

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/products" element={<Products />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
