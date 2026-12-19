function FavoriteEintragen(props) {
    const Ids = props.ids ? new Set(props.ids) : new Set([props.kontext.menu.id])
    let neue_favoriten = []

    if (Ids.isSubsetOf(props.kontext.favoriteObjekte)) {
        console.log('d')
        console.log(Ids)
        props.kontext.setFavoriteObjekte(new Set(props.kontext.favoriteObjekte.difference(Ids)))
    } else {
        console.log('a')
        console.log(Ids)
        neue_favoriten.push(...Ids.difference(props.kontext.favoriteObjekte))
        props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
    }
}

export default FavoriteEintragen
