function FavoriteEintragen(props) {
    const Ids = props.ids ? props.ids : [props.kontext.menu.id]
    console.log(Ids)
    let neue_favoriten = []

    for (const Id of Ids){
        if (!props.kontext.favoriteObjekte.has(Id)) {
            neue_favoriten.push(Id)
        } else {
            props.kontext.favoriteObjekte.delete(Id)
        }
    }
    props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
}

export default FavoriteEintragen
