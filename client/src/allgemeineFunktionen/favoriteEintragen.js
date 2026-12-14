function FavoriteEintragen(props) {
    const Ids = props.ids ? new Set(props.ids) : new Set([...props.kontext.menu.id])
    let neue_favoriten = []


    for (const Id of Ids){
        if (!(Ids.isSubsetOf(props.kontext.favoriteObjekte) && Ids.size === props.kontext.favoriteObjekte.size)) {
            neue_favoriten.push(Id)
            console.log('fdjkl')
        } else {
            props.kontext.favoriteObjekte.delete(Id)
        }
    }
    console.log(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
    props.kontext.setFavoriteObjekte(new Set([...props.kontext.favoriteObjekte, ...neue_favoriten]))
}

export default FavoriteEintragen
