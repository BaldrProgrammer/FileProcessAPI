import {useRef, useEffect} from "react";
import Ordner from "../../../../components/KleineKomponente/Ordner/Ordner.jsx";
import Datei from "../../../../components/KleineKomponente/Datei/Datei.jsx";
import favoriteEintragen from "../../../../allgemeineFunktionen/favoriteEintragen.js";
import objektLoeschen from "../../../../allgemeineFunktionen/objektLoeschen.js";
import './ObjekteTeil.css'

function ObjekteTeil({kontext}) {
    const ordnerRef = useRef(new Map())
    const dateiRef = useRef(new Map())

    function handleContextMenu(e, props) {
        e.preventDefault();
        if (kontext.menu === null) {
            kontext.setMenu({x: e.clientX, y: e.clientY, id: props.id});
        }
    }

    useEffect(() => { // haupt useEffect
        function tasteDrucken(e) {
            if (e.key === 'Escape') {
                if (kontext.objekteAusgewahlt.size > 0) {
                    kontext.setObjekteAusgewahlt(new Set())
                }
            } else if (e.key === 'Delete') {
                objektLoeschen({ kontext: kontext, ids: kontext.objekteAusgewahlt })
            } else if (e.code === 'KeyF') {
                favoriteEintragen({ kontext: kontext, ids: kontext.objekteAusgewahlt })
            }
        }

        window.addEventListener('keydown', tasteDrucken)
        return () => {
            window.removeEventListener('keydown', tasteDrucken)
        }
    }, [kontext])

    return (
        <div className="objekteTeil">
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
    )
}

export default ObjekteTeil
