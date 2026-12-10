import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "../../UI/components/NavBar";
import {DcPage,MarvelPage,SearchPage,HeroPage} from '../pages';

export const HeroesRoutes = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="dc" element={<DcPage />} />
          <Route path="marvel" element={<MarvelPage />} />

          <Route path="search" element={<SearchPage />} />
          <Route path="hero/:id" element={<HeroPage />} />

          <Route path="/*" element={<Navigate to="/marvel" />} />

        </Routes>
      </div>
    </>
  );
};
