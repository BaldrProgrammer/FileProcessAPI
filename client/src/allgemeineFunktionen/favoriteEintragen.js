function FavoriteEintragen(props) {
    const Ids = props.ids ? props.ids : [props.kontext.menu.id]
    console.log(Ids)
    return

    for (const Id of Ids){
        if (!props.kontext.favoriteObjekte.has(Id)) {
            props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, Id]))
        } else {
            props.kontext.favoriteObjekte.delete(Id)
            props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte]))
        }
    }
}

export default FavoriteEintragen
