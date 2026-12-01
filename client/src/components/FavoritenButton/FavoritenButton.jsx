import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './FavoritenButton.css'

function FavoritenButton(props) {
    const context = useContext(HauptContext)

    function favoriteEintragen() {
        if (!context.favoritenObjekte.includes(props.id)) {
            props.setFavoritenObjekte([...context.favoritenObjekte, props.id])
        }
    }

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${context.favoritenObjekte.includes(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`} onClick={favoriteEintragen}></button>
        </div>
    )
}

export default FavoritenButton
