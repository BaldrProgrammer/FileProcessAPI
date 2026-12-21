import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import favoriteEintragen from "../../../allgemeineFunktionen/favoriteEintragen.js";
import objektLoeschen from '../../../allgemeineFunktionen/objektLoeschen.js'
import './AuswahlenButton.css'
import herunterladenIcon from '../../../assets/auswahlenButtonIcon/auswahlenHerunterladenIcon.png'
import teilenIcon from '../../../assets/auswahlenButtonIcon/auswahlenTeilenIcon.png'
import linkIcon from '../../../assets/auswahlenButtonIcon/auswahlenLinkIcon.png'
import favoritenIcon from '../../../assets/auswahlenButtonIcon/auswahlenFavoritenIcon.png'
import kopierenIcon from '../../../assets/auswahlenButtonIcon/auswahlenKopierenIcon.png'
import loschenIcon from '../../../assets/auswahlenButtonIcon/auswahlenLoschenIcon.png'

const TYPEN_UND_ICONS = {
    herunterladen: herunterladenIcon,
    teilen: teilenIcon,
    link: linkIcon,
    favoriten: favoritenIcon,
    kopieren: kopierenIcon,
    loeschen: loschenIcon
}

const TYPEN_UND_FUNKTIONEN = {
    favoriten: favoriteEintragen,
    loeschen: objektLoeschen
}

function AuswahlenButton(props) {
    const kontext = useContext(HauptContext)

    return (
        <button className='AuswahlenButton'
                onClick={ () => {TYPEN_UND_FUNKTIONEN[props.typ]({ kontext: kontext, ids: kontext.objekteAusgewahlt, typ: 'AuswahlenButton' })} }
                data-title={props.typ} style={{ backgroundImage: `url(${TYPEN_UND_ICONS[props.typ]})`}}/>
    )
}

export default AuswahlenButton
