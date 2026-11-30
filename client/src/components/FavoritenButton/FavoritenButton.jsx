import './FavoritenButton.css'
import FavoritenHohlIcon from './FavoritenHohlIcon.png'

function FavoritenButton() {
    return (
        <div className='FavoritenButtonVerpackung'>
            <button className='FavoritenButton'>
                <img className='FavoritenButtonIcon' src={FavoritenHohlIcon} alt='' width='20px' height='20px'/>
            </button>
        </div>
    )
}

export default FavoritenButton
