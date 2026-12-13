import {useContext, useRef} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import Suchenfeld from "../../../components/KleineKomponente/Suchenfeld/Suchenfeld.jsx";
import HellDunkelButton from "../../../components/KleineKomponente/HellDunkelButton/HellDunkelButton.jsx";
import WegButton from "../../../components/KleineKomponente/WegButton/WegButton.jsx";
import SortButton from "../../../components/KleineKomponente/SortButton/SortButton.jsx";
import AuswahlenCheckbox from "../../../components/KleineKomponente/AuswahlenCheckbox/AuswahlenCheckbox.jsx";
import AuswahlenButton from "../../../components/KleineKomponente/AuswahlenButton/AuswahlenButton.jsx";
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
            <div className='oberTeil'>
                <Suchenfeld/>
                <div className='oberButtonsTeil'>
                    <HellDunkelButton setThema={kontext.setThema}/>
                </div>
            </div>
            <div className='wegTeil'>
                <div className='wegDiv'>
                    <WegButton text="⏴" welscheSeitePfeil=" LinkerPfeil"/>
                    {kontext.aktuellPfad.split('/').toSpliced(0, 1).map((ordnerName, index) =>
                        <WegButton text={ordnerName}
                                   ordnerPfad={kontext.aktuellPfad.split('/').toSpliced(0, 1).slice(0, index + 1)}
                                   idid={index} setAktuellPfad={kontext.setAktuellPfad} key={index}/>
                    )}
                    <WegButton text="⏵" welscheSeitePfeil=" RechterPfeil"/>
                </div>
            </div>
            <div className="sortTeil">
                <div className="AuswahlenAlleVerpackung">
                    <AuswahlenCheckbox typ='Haupt' id=''/>
                </div>
                {kontext.objekteAusgewahlt.size === 0 ?
                    <div className="sortButtons">
                        <SortButton text='Name'/>
                        <SortButton text='Änderung'/>
                        <SortButton text='Größe'/>
                    </div> :
                    <div className="AuswahlenButtons" onClick={(e) => {e.stopPropagation()}}>
                        <p>{kontext.objekteAusgewahlt.size} Objekt{kontext.objekteAusgewahlt.size === 1 ? '' : 'e'} ausgewählt</p>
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
