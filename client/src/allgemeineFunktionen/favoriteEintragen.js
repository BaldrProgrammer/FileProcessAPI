function FavoriteEintragen(props) {
    console.log(props)
    const Id = props.id ? props.id : props.kontext.menu.id

    if (!props.kontext.favoriteObjekte.has(Id)) {
        props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, Id]))
    } else {
        props.kontext.favoriteObjekte.delete(Id)
        props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte]))
    }
}

export default FavoriteEintragen
