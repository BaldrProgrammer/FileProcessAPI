import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './AuswahlenCheckbox.css'

function AuswahlenCheckbox(props) {
    const context = useContext(HauptContext)

    function wahlen() {
        if (props.typ === 'Haupt') {
            if (!(context.objekteAusgewahlt.size===Object.keys(context.ordnerListe).length+Object.keys(context.dateiListe).length)) {
                console.log(props.id)
                let Objekte = []

                for (let i= 0; i < Object.keys(context.ordnerListe).length; i++) {
                    Objekte.push(context.ordnerListe[i]['id'])
                }
                for (let i= 0; i < Object.keys(context.dateiListe).length; i++) {
                    Objekte.push(context.dateiListe[i]['id'])
                }

                context.setObjekteAusgewahlt(new Set(Objekte))
            } else {
                context.setObjekteAusgewahlt(new Set())
            }

        } else if (props.typ === 'Objekt') {
            if (!context.objekteAusgewahlt.has(props.id)) {
                context.setObjekteAusgewahlt(new Set([...context.objekteAusgewahlt, props.id]))
            } else {
                context.objekteAusgewahlt.delete(props.id)
                context.setObjekteAusgewahlt(new Set([...context.objekteAusgewahlt]))
            }
        }
    }

    return (
        <div className='AuswahlenCheckboxVerpackung' onClick={(e) => e.stopPropagation()}>
            <input className='AuswahlenCheckbox' id={`AuswahlenCheckbox${props.typ}${props.id}`} onChange={wahlen}
                   type={'checkbox'}
                   checked={props.typ === 'Objekt' ?
                       context.objekteAusgewahlt.has(props.id)
                       : context.objekteAusgewahlt.size===Object.keys(context.ordnerListe).length+Object.keys(context.dateiListe).length}/>
            <label htmlFor={`AuswahlenCheckbox${props.typ}${props.id}`}></label>
        </div>
    )
}

export default AuswahlenCheckbox
