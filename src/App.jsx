import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
export HomePage from './pages/HomePage';
export ContactDetailPage from './pages/ContactDetailPage';
export LoginPage from './pages/LoginPage';
export NotFoundPage from './pages/NotFoundPage';
const App = () => {
    return (
  <Router>
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/contacts/:id" element={<ContactDetailPage />}></Route>
      <Route path="/login" element={<LoginPage />}></Route>
      <Route path="*" element={<NotFoundPage/>}></Route>
    </Routes>
  </Router>
)
}
export default App;