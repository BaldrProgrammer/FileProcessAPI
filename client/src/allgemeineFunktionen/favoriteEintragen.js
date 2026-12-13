function FavoriteEintragen(props) {
    const Ids = props.ids ? props.ids : [props.kontext.menu.id]
    console.log(Ids)

    for (const Id of Ids){
        console.log(Id)
        if (!props.kontext.favoriteObjekte.has(Id)) {
            props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, Id]))
        } else {
            props.kontext.favoriteObjekte.delete(Id)
            props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte]))
        }
    }
}

export default FavoriteEintragen
