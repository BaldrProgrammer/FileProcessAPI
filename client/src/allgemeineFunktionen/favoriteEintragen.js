function FavoriteEintragen(props) {
    const Ids = props.ids ? new Set(props.ids) : new Set([props.kontext.menu.id])
    let neue_favoriten = []

    if (Ids.isSubsetOf(props.kontext.favoriteObjekte)) {
        props.kontext.setFavoriteObjekte(new Set(props.kontext.favoriteObjekte.difference(Ids)))
    } else {
        neue_favoriten.push(...Ids.difference(props.kontext.favoriteObjekte))
        props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
    }
}

export default FavoriteEintragen
