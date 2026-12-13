import {useContext, useRef} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import OberTeil from "./OberTeil/OberTeil.jsx";
import WegTeil from "./WegTeil/WegTeil.jsx";
import SortTeil from "./SortTeil/SortTeil.jsx";
import Ordner from "../../../components/KleineKomponente/Ordner/Ordner.jsx";
import Datei from "../../../components/KleineKomponente/Datei/Datei.jsx";
import './HauptVerpackung.css'

function HauptVerpackung() {
    const kontext = useContext(HauptContext)
    const ordnerRef = useRef(new Map())
    const dateiRef = useRef(new Map())

    function handleContextMenu(e, props) {
        e.preventDefault();
        if (kontext.menu === null) {
            console.log(kontext)
            kontext.setMenu({x: e.clientX, y: e.clientY, id: props.id});
        }
    }

    return (
        <main className='HauptVerpackung'>
            <OberTeil kontext={kontext}/>
            <WegTeil kontext={kontext}/>
            <SortTeil kontext={kontext}/>
            <div className="dateiTeil">
                {kontext.ordnerListe.map(ordner =>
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
                        setAktuellPfad={kontext.setAktuellPfad}
                        handleContextMenu={handleContextMenu}
                        setMenu={kontext.setMenu}
                    />
                )}
                {kontext.dateiListe.map(datei =>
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
                        setMenu={kontext.setMenu}
                    />
                )}
            </div>
        </main>
    )
}

export default HauptVerpackung
