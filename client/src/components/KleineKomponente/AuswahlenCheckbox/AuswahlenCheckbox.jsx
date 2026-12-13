import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import './AuswahlenCheckbox.css'

function AuswahlenCheckbox(props) {
    const kontext = useContext(HauptContext)

    function wahlen() {
        if (props.typ === 'Haupt') {
            if (!(kontext.objekteAusgewahlt.size===Object.keys(kontext.ordnerListe).length+Object.keys(kontext.dateiListe).length)) {
                console.log(props.id)
                let Objekte = []

                for (let i= 0; i < Object.keys(kontext.ordnerListe).length; i++) {
                    Objekte.push(kontext.ordnerListe[i]['id'])
                }
                for (let i= 0; i < Object.keys(kontext.dateiListe).length; i++) {
                    Objekte.push(kontext.dateiListe[i]['id'])
                }

                kontext.setObjekteAusgewahlt(new Set(Objekte))
            } else {
                kontext.setObjekteAusgewahlt(new Set())
            }

        } else if (props.typ === 'Objekt') {
            if (!kontext.objekteAusgewahlt.has(props.id)) {
                kontext.setObjekteAusgewahlt(new Set([...kontext.objekteAusgewahlt, props.id]))
            } else {
                kontext.objekteAusgewahlt.delete(props.id)
                kontext.setObjekteAusgewahlt(new Set([...kontext.objekteAusgewahlt]))
            }
        }
    }

    return (
        <div className='AuswahlenCheckboxVerpackung' onClick={(e) => e.stopPropagation()}>
            <input className='AuswahlenCheckbox' id={`AuswahlenCheckbox${props.typ}${props.id}`} onChange={wahlen}
                   type={'checkbox'}
                   checked={props.typ === 'Objekt' ?
                       kontext.objekteAusgewahlt.has(props.id)
                       : kontext.objekteAusgewahlt.size===Object.keys(kontext.ordnerListe).length+Object.keys(kontext.dateiListe).length}/>
            <label htmlFor={`AuswahlenCheckbox${props.typ}${props.id}`}></label>
        </div>
    )
}

export default AuswahlenCheckbox
