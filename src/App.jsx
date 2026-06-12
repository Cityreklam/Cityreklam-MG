import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import OmOss from './pages/OmOss.jsx';
import Kontakt from './pages/Kontakt.jsx';
import Nyheter from './pages/Nyheter.jsx';
import Prislista from './pages/Prislista.jsx';
import TipsInfo from './pages/TipsInfo.jsx';
import VartErbjudande from './pages/VartErbjudande.jsx';
import ArlandaExpress from './pages/ArlandaExpress.jsx';
import Skistar from './pages/Skistar.jsx';
import SkistarValjer from './pages/SkistarValjer.jsx';
import Fjordkraft from './pages/Fjordkraft.jsx';
import Avtalsvillkor from './pages/Avtalsvillkor.jsx';
import Forsaljningsvillkor from './pages/Forsaljningsvillkor.jsx';
import Kvalitetspolicy from './pages/Kvalitetspolicy.jsx';
import Miljopolicy from './pages/Miljopolicy.jsx';
import Kvalitetsledningssystem from './pages/Kvalitetsledningssystem.jsx';
import Miljocertifiering from './pages/Miljocertifiering.jsx';
import StyleGuide from './pages/StyleGuide.jsx';
import DetailPrislista from './pages/DetailPrislista.jsx';
import DetailKontakt from './pages/DetailKontakt.jsx';
import DetailInspiration from './pages/DetailInspiration.jsx';
import DetailNyheter from './pages/DetailNyheter.jsx';
import DetailBussytor from './pages/DetailBussytor.jsx';
import DetailDistributionslista from './pages/DetailDistributionslista.jsx';
import DetailLedigaTjanster from './pages/DetailLedigaTjanster.jsx';
import DetailIntegritetspolicy from './pages/DetailIntegritetspolicy.jsx';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/js/webflow.js';
    script.type = 'text/javascript';
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/om-oss" element={<OmOss />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/nyheter" element={<Nyheter />} />
        <Route path="/prislista" element={<Prislista />} />
        <Route path="/tips-info" element={<TipsInfo />} />
        <Route path="/vart-erbjudande" element={<VartErbjudande />} />
        <Route path="/vart-erbjudande-arlanda-express" element={<ArlandaExpress />} />
        <Route path="/vart-erbjudande-skistar" element={<Skistar />} />
        <Route path="/skistar-valjer-cityreklam" element={<SkistarValjer />} />
        <Route path="/fjordkraft-valde-arlanda-express-for-att-na-foretagskunder-och-beslutsfattare" element={<Fjordkraft />} />
        <Route path="/avtalsvillkor" element={<Avtalsvillkor />} />
        <Route path="/forsaljningsvillkor" element={<Forsaljningsvillkor />} />
        <Route path="/kvalitetspolicy" element={<Kvalitetspolicy />} />
        <Route path="/miljopolicy" element={<Miljopolicy />} />
        <Route path="/kvalitetsledningssystem" element={<Kvalitetsledningssystem />} />
        <Route path="/miljocertifiering" element={<Miljocertifiering />} />
        <Route path="/style-guide" element={<StyleGuide />} />
        <Route path="/detail-prislista" element={<DetailPrislista />} />
        <Route path="/detail-kontakt" element={<DetailKontakt />} />
        <Route path="/detail-inspiration" element={<DetailInspiration />} />
        <Route path="/detail-nyheter" element={<DetailNyheter />} />
        <Route path="/detail-bussytor" element={<DetailBussytor />} />
        <Route path="/detail-distributionslista" element={<DetailDistributionslista />} />
        <Route path="/detail-lediga-tjanster" element={<DetailLedigaTjanster />} />
        <Route path="/detail-integritetspolicy" element={<DetailIntegritetspolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
