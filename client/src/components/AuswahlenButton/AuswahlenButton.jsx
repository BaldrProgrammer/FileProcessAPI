import './AuswahlenButton.css'
import herunterladenIcon from '../../assets/auswahlenButtonIcon/auswahlenHerunterladenIcon.png'
import teilenIcon from '../../assets/auswahlenButtonIcon/auswahlenTeilenIcon.png'
import linkIcon from '../../assets/auswahlenButtonIcon/auswahlenLinkIcon.png'
import favoritenIcon from '../../assets/auswahlenButtonIcon/auswahlenFavoritenIcon.png'
import kopierenIcon from '../../assets/auswahlenButtonIcon/auswahlenKopierenIcon.png'
import loschenIcon from '../../assets/auswahlenButtonIcon/auswahlenLoschenIcon.png'

const TYPEN_UND_ICONS = {
    herunterladen: herunterladenIcon,
    teilen: teilenIcon,
    link: linkIcon,
    favoriten: favoritenIcon,
    kopieren: kopierenIcon,
    loschen: loschenIcon
}

function AuswahlenButton(props) {
    return (
        <button className='AuswahlenButton' data-title={props.typ} style={{ backgroundImage: `url(${TYPEN_UND_ICONS[props.typ]})`}}/>
    )
}

export default AuswahlenButton
