function FavoriteEintragen(props) {
    const Ids = props.ids ? new Set(props.ids) : new Set([props.kontext.menu.id])
    let neue_favoriten = []

    if (Ids.isSubsetOf(props.kontext.favoriteObjekte)){
        console.log('fjdskl')
        props.kontext.setFavoriteObjekte(new Set(Ids.difference(props.kontext.favoriteObjekte)))
    } else {
        neue_favoriten.push(...Ids.difference(props.kontext.favoriteObjekte))
        props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
    }
}

export default FavoriteEintragen
