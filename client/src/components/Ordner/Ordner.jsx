import {useContext, useState} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import WahlenCheckbox from '../WahlenCheckbox/WahlenCheckbox.jsx'
import FavoritenButton from '../FavoritenButton/FavoritenButton.jsx'
import './Ordner.css'
import icon from '../../assets/dateiIcon/ordnerIcon.png'

function Ordner(props) {
    const context = useContext(HauptContext)
    const [istAktiv, setIstAktiv] = useState(false)

    function ordnerMausEin() {
        setIstAktiv(true)
    }

    function ordnerMausAus() {
        setIstAktiv(false)
    }

    function ordnerWahlen(e) {
        e.stopPropagation();
        props.setMenu(null)
        if (e.ctrlKey || e.metaKey) {
            props.setObjekteAusgewahlt(new Set([...context.objekteAusgewahlt, props.args.id]))
        } else {
            props.setObjekteAusgewahlt(new Set())
            props.setObjekteAusgewahlt(new Set([props.args.id]))
        }
    }

    function ordnerOffnen(ordnerPfad) {
        props.setAktuellPfad(ordnerPfad)
    }

    return (
        <div className={`einOrdnerVerpackung ${context.objekteAusgewahlt.has(props.args.id) ? 'ausgewahlt' : ''}`}
             ref={props.ref} onContextMenu={(e) => {props.handleContextMenu(e, { id: `Ordner__${props.args.id}` })}}
             onClick={ordnerWahlen}
             onDoubleClick={() => ordnerOffnen(props.args.ordnerPfad)}
             onMouseEnter={ordnerMausEin}
             onMouseLeave={ordnerMausAus}
        >
            <div className="einOrdner">
                {/*<div className='wahlenCheckboxVerpackung'>*/}
                {/*    {(istAktiv ||*/}
                {/*        context.objekteAusgewahlt.size > 0 ||*/}
                {/*        context.objekteAusgewahlt.size > 0) && <WahlenCheckbox id={props.args.id} typ='Ordner' setOrdnernAusgewahlt={props.setOrdnernAusgewahlt}/>}*/}
                {/*</div>*/}
                <div className="ordnerIconVerpackung">
                    <img className='ordnerIcon' src={icon} alt='' width='20px' height='20px'/>
                </div>
                <div className='ordnerName'>{props.args.name}</div>
                <div className="favoritenButtonVerpackung">
                    {(istAktiv ||
                        context.objekteAusgewahlt.size > 0 ||
                        context.objekteAusgewahlt.size > 0) && <FavoritenButton id={props.args.id} typ='Ordner' setFavoriteOrdnern={props.setFavoriteOrdnern}/>}
                </div>
                <div className='ordnerAnderung'>{props.args.letztAnderung}</div>
                <div className='ordnerGrosse'>--</div>
            </div>
        </div>
    )
}


export default Ordner
