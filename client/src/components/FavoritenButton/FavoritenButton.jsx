import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './FavoritenButton.css'

function FavoritenButton(props) {
    const context = useContext(HauptContext)

    function favoriteEintragen(e) {
        e.stopPropagation()
        if (!context.favoritenObjekte.has(props.id)) {
            props.setFavoritenObjekte(new Set([...context.favoritenObjekte, props.id]))
        } else {
            context.favoritenObjekte.delete(props.id)
            props.setFavoritenObjekte(new Set([...context.favoritenObjekte]))
        }
    }

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${context.favoritenObjekte.has(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`} onClick={favoriteEintragen}></button>
        </div>
    )
}

export default FavoritenButton
