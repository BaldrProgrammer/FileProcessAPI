import SeitenLeiste from "./components/GrosseTeileKomponente/SeitenLeiste/SeitenLeiste.jsx";
import HauptVerpackung from "./components/GrosseTeileKomponente/HauptVerpackung/HauptVerpackung.jsx";

import OrdnerDateiKontextMenu from "./components/KleineKomponente/OrdnerDateiKontextMenu/OrdnerDateiKontextMenu.jsx";
import {HauptContext} from "./context/HauptContext.js";
import {useState, useEffect, useRef} from 'react';
import './App.css'


function App() {
    const [aktuellPfad, setAktuellPfad] = useState('')
    const [aktuellSort, setAktuellSort] = useState('')
    const [thema, setThema] = useState('hell')
    const [menu, setMenu] = useState(null);

    const [objekteAusgewahlt, setObjekteAusgewahlt] = useState(new Set())
    const [favoriteObjekte, setFavoriteObjekte] = useState(new Set())

    const [ordnerListe, setOrdnerListe] = useState([
        {id: 'Ordner__1', name: 'Czechia', ordnerPfad: '/Czechia', letztAnderung: '28.08.26 14:02'},
        {id: 'Ordner__2', name: 'Austria', ordnerPfad: '/Austria', letztAnderung: '01.10.26 01:23'},
        {id: 'Ordner__3', name: 'Hungary', ordnerPfad: '/Hungary', letztAnderung: '09.02.26 19:30'},
        {id: 'Ordner__4', name: 'Germany', ordnerPfad: '/Germany', letztAnderung: '08.11.26 02:08'}
    ])

    const [dateiListe, setDateiListe] = useState([
        {id: 'Datei__1', name: 'photo.jpg', dateiPfad: '/photo.jpg', letztAnderung: '10.11.26 22:23', grosse: 355655},
        {id: 'Datei__2', name: 'audio.mp3', dateiPfad: '/audio.mp3', letztAnderung: '13.11.26 00:49', grosse: 2334875},
        {id: 'Datei__3', name: 'video.mp4', dateiPfad: '/video.mp4', letztAnderung: '13.11.26 01:10', grosse: 143554875},
        {id: 'Datei__4', name: 'text.txt', dateiPfad: '/text.txt', letztAnderung: '13.11.26 00:08', grosse: 154},
    ])

    function appOnClick() {
        setObjekteAusgewahlt(new Set())
        setMenu(null);
    }

    function appOnRightClick(e) {
        if (menu !== null) {
            e.preventDefault();
            setMenu(null);
        }
    }

    useEffect(() => { // haupt useEffect
        function tasteDrucken(e) {
            if (e.key === 'Escape') {
                if (objekteAusgewahlt.size > 0) { setObjekteAusgewahlt(new Set()) }
            }
        }

        window.addEventListener('keydown', tasteDrucken)
        return () => {
            window.removeEventListener('keydown', tasteDrucken)
        }
    }, [objekteAusgewahlt])

    return (
        <HauptContext.Provider value={{
            aktuellPfad, thema, menu, objekteAusgewahlt, favoriteObjekte, ordnerListe, dateiListe, aktuellSort,
            setOrdnerListe, setDateiListe, setAktuellPfad, setThema, setMenu, setObjekteAusgewahlt, setFavoriteObjekte, setAktuellSort
        }}>
            <div className='app' onClick={appOnClick} onContextMenu={appOnRightClick}>
                {menu && (
                    <OrdnerDateiKontextMenu setMenu={setMenu}/>
                )}
                <SeitenLeiste/>
                <HauptVerpackung/>
            </div>
        </HauptContext.Provider>
    )
}

export default App
