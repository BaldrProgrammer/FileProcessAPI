import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import FavoriteEintragen from '../../../allgemeineFunktionen/favoriteEintragen.js'
import './FavoritenButton.css'

function FavoritenButton(props) {
    const kontext = useContext(HauptContext)

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className={`FavoritenButton ${kontext.favoriteObjekte.has(props.id) ? 'inFavoriten' : 'nichtFavoriten'}`}
                    onClick={(e) => {
                        e.stopPropagation()
                        FavoriteEintragen({kontext: kontext, ids: [props.id]})}
            }></button>
        </div>
    )
}

export default FavoritenButton
