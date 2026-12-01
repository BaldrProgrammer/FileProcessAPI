import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './FavoritenButton.css'

function FavoritenButton(props) {
    const context = useContext(HauptContext)

    function favoriteEintragen(e) {
        e.stopPropagation()
        if (props.typ === 'Ordner') {
            if (!context.favoriteOrdnern.has(props.id)) {
                props.setFavoriteOrdnern(new Set([...context.favoriteOrdnern, props.id]))
            } else {
                context.favoriteOrdnern.delete(props.id)
                props.setFavoriteOrdnern(new Set([...context.favoriteOrdnern]))
            }
        }
    }

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${context.favoriteOrdnern.has(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`} onClick={favoriteEintragen}></button>
        </div>
    )
}

export default FavoritenButton
