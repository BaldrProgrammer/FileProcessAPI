import {useContext, useState} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import AuswahlenCheckbox from '../AuswahlenCheckbox/AuswahlenCheckbox.jsx'
import FavoritenButton from '../FavoritenButton/FavoritenButton.jsx'
import objektWahlen from '../../../allgemeineFunktionen/objektWahlen.js'
import './Ordner.css'
import icon from '../../../assets/dateiIcon/ordnerIcon.png'

function Ordner(props) {
    const kontext = useContext(HauptContext)
    const [istAktiv, setIstAktiv] = useState(false)

    function ordnerMausEin() {
        setIstAktiv(true)
    }

    function ordnerMausAus() {
        setIstAktiv(false)
    }

    function ordnerOffnen(ordnerPfad) {
        props.setAktuellPfad(ordnerPfad)
    }

    return (
        <div className={`einOrdnerVerpackung ${kontext.objekteAusgewahlt.has(props.args.id) ? 'ausgewahlt' : ''}`}
             ref={props.ref} onContextMenu={(e) => {props.handleContextMenu(e, { id: props.args.id })}}
             onClick={(e) => objektWahlen({ e: e, args: props.args, kontext: kontext })}
             onDoubleClick={() => ordnerOffnen(props.args.ordnerPfad)}
             onMouseEnter={ordnerMausEin}
             onMouseLeave={ordnerMausAus}
        >
            <div className="einOrdner">
                <div className='AuswahlenCheckboxVerpackung'>
                    {(istAktiv ||
                        kontext.objekteAusgewahlt.size > 0 ||
                        kontext.objekteAusgewahlt.size > 0) && <AuswahlenCheckbox id={props.args.id} typ='Objekt'/>}
                </div>
                <div className="ordnerIconVerpackung">
                    <img className='ordnerIcon' src={icon} alt='' width='20px' height='20px'/>
                </div>
                <div className='ordnerName'>{props.args.name}</div>
                <div className="favoritenButtonVerpackung">
                    {(istAktiv ||
                        kontext.objekteAusgewahlt.size > 0 ||
                        kontext.objekteAusgewahlt.size > 0) && <FavoritenButton id={props.args.id}/>}
                </div>
                <div className='ordnerAnderung'>{props.args.letztAnderung}</div>
                <div className='ordnerGrosse'>--</div>
            </div>
        </div>
    )
}


export default Ordner
