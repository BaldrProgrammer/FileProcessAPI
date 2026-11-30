import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './FavoritenButton.css'

function FavoritenButton(props) {
    const context = useContext(HauptContext)

    function favoriteEintragen() {
        console.log('FavoritenButton')
    }

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${context.favoritenObjekte.includes(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`} onClick={favoriteEintragen}></button>
        </div>
    )
}

export default FavoritenButton
