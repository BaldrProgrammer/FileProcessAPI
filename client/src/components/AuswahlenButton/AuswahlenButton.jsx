import './AuswahlenButton.css'
import herunterladenIcon from '../../assets/auswahlenButtonIcon/auswahlenHerunterladenIcon.png'

const TYPEN_UND_ICONS = {
    herunterladen: herunterladenIcon,
}

function AuswahlenButton(props) {
    return (
        <button className='AuswahlenButton'
                style={{ backgroundImage: `url(${TYPEN_UND_ICONS[props.typ]})` }}
                onClick={(e) => {e.stopPropagation()}}/>
    )
}

export default AuswahlenButton
