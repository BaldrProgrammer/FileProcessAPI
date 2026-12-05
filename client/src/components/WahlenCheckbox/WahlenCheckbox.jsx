import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './WahlenCheckbox.css'

function WahlenCheckbox(props) {
    const context = useContext(HauptContext)

    function wahlen() {
        if (props.typ === 'Haupt') {
            let Ordnern = []
            let Dateien = []

            for (let i= 0; i < Object.keys(context.ordnerListe).length; i++) {
                Ordnern.push(context.ordnerListe[i]['id'])
                console.log(Ordnern)
            }
            for (let i= 0; i < Object.keys(context.dateiListe).length; i++) {
                Dateien.push(context.dateiListe[i]['id'])
                console.log(Dateien)
            }
            context.setOrdnernAusgewahlt(new Set(Ordnern))
            context.setDateienAusgewahlt(new Set(Dateien))
        } else if (props.typ === 'Ordner') {
            if (!context.ordnernAusgewahlt.has(props.id)) {
                props.setOrdnernAusgewahlt(new Set([...context.ordnernAusgewahlt, props.id]))
            } else {
                context.ordnernAusgewahlt.delete(props.id)
                props.setOrdnernAusgewahlt(new Set([...context.ordnernAusgewahlt]))
            }
        } else if (props.typ === 'Datei') {
            if (!context.dateienAusgewahlt.has(props.id)) {
                props.setDateienAusgewahlt(new Set([...context.dateienAusgewahlt, props.id]))
            } else {
                context.dateienAusgewahlt.delete(props.id)
                props.setDateienAusgewahlt(new Set([...context.dateienAusgewahlt]))
            }
        }
    }

    return (
        <div className='WahlenCheckboxVerpackung' onClick={(e) => e.stopPropagation()}>
            <input className='WahlenCheckbox' id={`WahlenCheckbox${props.typ}${props.id}`} onChange={wahlen}
                   type={'checkbox'}
                   checked={props.typ === 'Ordner' ? context.ordnernAusgewahlt.has(props.id) : context.dateienAusgewahlt.has(props.id)}/>
            <label htmlFor={`WahlenCheckbox${props.typ}${props.id}`}></label>
        </div>
    )
}

export default WahlenCheckbox
