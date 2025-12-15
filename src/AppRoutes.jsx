import {Routes, Route} from "react-router-dom";
import App from "./App.jsx";
import Home from "./Routes/Home.jsx";
import UserPages from "./Routes/UserPages.jsx";
import Reports from "./Routes/Reports.jsx";
import PokeApi from "./Routes/PokeApi.jsx";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="pages" element={<UserPages />} />
        <Route path="home" element={<Home />} />
        <Route path="reports" element={<Reports />} />
        <Route path="pokeapi" element={<PokeApi />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Route>
    </Routes>
  );
};
