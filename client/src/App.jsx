import OrdnerDateiKontextMenu from "./components/KleineKomponente/OrdnerDateiKontextMenu/OrdnerDateiKontextMenu.jsx";
import Logo from './components/KleineKomponente/Logo/Logo.jsx'
import Suchenfeld from "./components/KleineKomponente/Suchenfeld/Suchenfeld.jsx";
import HellDunkelButton from "./components/KleineKomponente/HellDunkelButton/HellDunkelButton.jsx";
import WegButton from "./components/KleineKomponente/WegButton/WegButton.jsx";
import SortButton from "./components/KleineKomponente/SortButton/SortButton.jsx";
import AuswahlenCheckbox from "./components/KleineKomponente/AuswahlenCheckbox/AuswahlenCheckbox.jsx";
import AuswahlenButton from "./components/KleineKomponente/AuswahlenButton/AuswahlenButton.jsx";
import Ordner from "./components/KleineKomponente/Ordner/Ordner.jsx";
import Datei from "./components/KleineKomponente/Datei/Datei.jsx";
import SeitenButton from "./components/KleineKomponente/SeitenButton/SeitenButton.jsx";
import {HauptContext} from "./context/HauptContext.js";
import {useState, useEffect, useRef} from 'react';
import './App.css'


function App() {
    const [aktuellPfad, setAktuellPfad] = useState("")
    const [thema, setThema] = useState('hell')
    const [menu, setMenu] = useState(null);

    const [objekteAusgewahlt, setObjekteAusgewahlt] = useState(new Set())
    const [favoriteObjekte, setFavoriteObjekte] = useState(new Set())

    const ordnerRef = useRef(new Map())
    const dateiRef = useRef(new Map())

    const [ordnerListe, setOrdnerListe] = useState([
        {id: 'Ordner__1', name: 'Austria', ordnerPfad: '/Austria', letztAnderung: '01.10.26 01:23'},
        {id: 'Ordner__2', name: 'Czechia', ordnerPfad: '/Czechia', letztAnderung: '28.08.26 14:02'},
        {id: 'Ordner__3', name: 'Germany', ordnerPfad: '/Germany', letztAnderung: '08.11.26 02:08'},
        {id: 'Ordner__4', name: 'Hungary', ordnerPfad: '/Hungary', letztAnderung: '09.02.26 19:30'}
    ])

    const [dateiListe, setDateiListe] = useState([
        {id: 'Datei__1', name: 'photo.jpg', dateiPfad: '/photo.jpg', letztAnderung: '10.11.26 22:23', grosse: 5784},
        {id: 'Datei__2', name: 'audio.mp3', dateiPfad: '/audio.mp3', letztAnderung: '13.11.26 00:49', grosse: 2334875},
        {id: 'Datei__3', name: 'video.mp4', dateiPfad: '/video.mp4', letztAnderung: '13.11.26 01:10', grosse: 14354875},
        {id: 'Datei__4', name: 'text.txt', dateiPfad: '/text.txt', letztAnderung: '13.11.26 00:08', grosse: 154},
    ])

    function handleContextMenu(e, props) {
        e.preventDefault();
        if (menu === null) {
            console.log()
            setMenu({x: e.clientX, y: e.clientY, id: props.id});
        }
    }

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
            thema, menu, objekteAusgewahlt, favoriteObjekte, ordnerListe, dateiListe,
            setObjekteAusgewahlt, setFavoriteObjekte
        }}>
            <div className='app' onClick={appOnClick} onContextMenu={appOnRightClick}>
                {menu && (
                    <OrdnerDateiKontextMenu setMenu={setMenu}/>
                )}
                <aside className='seitenLeiste'>
                    <Logo/>
                    <div className="seitenButtonsTeil">
                        <SeitenButton text="Neu" istNeuButton={true}/>
                        <SeitenButton text="Favoriten"/>
                        <SeitenButton text="Kürzlich"/>
                        <SeitenButton text="Geteilt"/>
                        <SeitenButton text="Freunden"/>
                        <SeitenButton text="Papierkorb"/>
                    </div>
                    <div className="speicherTeil">

                    </div>
                </aside>
                <main className='HauptVerpackung'>
                    <div className='oberTeil'>
                        <Suchenfeld/>
                        <div className='oberButtonsTeil'>
                            <HellDunkelButton setThema={setThema}/>
                        </div>
                    </div>
                    <div className='wegTeil'>
                        <div className='wegDiv'>
                            <WegButton text="⏴" welscheSeitePfeil=" LinkerPfeil"/>
                            {aktuellPfad.split('/').toSpliced(0, 1).map((ordnerName, index) =>
                                <WegButton text={ordnerName}
                                           ordnerPfad={aktuellPfad.split('/').toSpliced(0, 1).slice(0, index + 1)}
                                           idid={index} setAktuellPfad={setAktuellPfad} key={index}/>
                            )}
                            <WegButton text="⏵" welscheSeitePfeil=" RechterPfeil"/>
                        </div>
                    </div>
                    <div className="sortTeil">
                        <div className="AuswahlenAlleVerpackung">
                            <AuswahlenCheckbox typ='Haupt' id=''/>
                        </div>
                        {objekteAusgewahlt.size === 0 ?
                            <div className="sortButtons">
                                <SortButton text='Name'/>
                                <SortButton text='Änderung'/>
                                <SortButton text='Größe'/>
                            </div> :
                            <div className="AuswahlenButtons" onClick={(e) => {e.stopPropagation()}}>
                                <p>{objekteAusgewahlt.size} Objekt{objekteAusgewahlt.size === 1 ? '' : 'e'} ausgewählt</p>
                                <AuswahlenButton typ='herunterladen'/>
                                <AuswahlenButton typ='teilen'/>
                                <AuswahlenButton typ='link'/>
                                <AuswahlenButton typ='favoriten'/>
                                <AuswahlenButton typ='kopieren'/>
                                <AuswahlenButton typ='loschen'/>
                            </div>
                        }
                    </div>
                    <div className="dateiTeil">
                        {ordnerListe.map(ordner =>
                            <Ordner
                                key={ordner.id}
                                ref={(elemente) => {
                                    if (elemente) {
                                        ordnerRef.current.set(ordner.id, elemente)
                                    } else {
                                        ordnerRef.current.delete(ordner.id)
                                    }
                                }}
                                args={ordner}
                                setAktuellPfad={setAktuellPfad}
                                handleContextMenu={handleContextMenu}
                                setMenu={setMenu}
                            />
                        )}
                        {dateiListe.map(datei =>
                            <Datei
                                key={datei.id}
                                ref={(elemente) => {
                                    if (elemente) {
                                        dateiRef.current.set(datei.id, elemente)
                                    } else {
                                        dateiRef.current.delete(datei.id)
                                    }
                                }}
                                args={datei}
                                handleContextMenu={handleContextMenu}
                                setMenu={setMenu}
                            />
                        )}
                    </div>
                </main>
            </div>
        </HauptContext.Provider>
    )
}

export default App
