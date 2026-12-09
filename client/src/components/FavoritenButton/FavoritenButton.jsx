import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import FavoriteEintragen from '../../allgemeineFunktionen/favoriteEintragen.js'
import './FavoritenButton.css'

function FavoritenButton(props) {
    const context = useContext(HauptContext)

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${context.favoriteObjekte.has(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`}
                    onClick={(e) => {
                        e.stopPropagation()
                        FavoriteEintragen(context, props.typ, props.id)}
            }></button>
        </div>
    )
}

export default FavoritenButton
