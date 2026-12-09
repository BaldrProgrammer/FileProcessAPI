function FavoriteEintragen(kontext, typ, Id) {
    console.log(kontext.favoriteObjekte)
    if (!kontext.favoriteObjekte.has(Id)) {
        kontext.setFavoriteObjekte(new Set([...kontext.favoriteObjekte, Id]))
    } else {
        kontext.favoriteObjekte.delete(Id)
        kontext.setFavoriteObjekte(new Set([...kontext.favoriteObjekte]))
    }
}

export default FavoriteEintragen
