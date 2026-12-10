import './AuswahlenButton.css'
import icon from '../../assets/auswahlenButtonIcon/auswahlenHinunterladenIcon.png'

function AuswahlenButton() {
    return (
        <button className='AuswahlenButton' style={{ backgroundImage: `url(${icon})` }}/>
    )
}

export default AuswahlenButton
