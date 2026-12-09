function FavoriteEintragen(kontext, id) {
    console.log(kontext.favoriteObjekte)
    if (!kontext.favoriteObjekte.has(id)) {
        kontext.setFavoriteObjekte(new Set([...kontext.favoriteObjekte, id]))
    } else {
        kontext.favoriteObjekte.delete(id)
        kontext.setFavoriteObjekte(new Set([...kontext.favoriteObjekte]))
    }
}

export default FavoriteEintragen
