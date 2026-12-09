function FavoriteEintragen(kontext, typ, Id) {
    if (typ === 'Ordner') {
        if (!kontext.favoriteOrdnern.has(Id)) {
            kontext.setFavoriteOrdnern(new Set([...kontext.favoriteOrdnern, Id]))
        } else {
            kontext.favoriteOrdnern.delete(Id)
            kontext.setFavoriteOrdnern(new Set([...kontext.favoriteOrdnern]))
        }
    } else if (typ === 'Datei') {
        if (!kontext.favoriteDateien.has(Id)) {
            kontext.setFavoriteDateien(new Set([...kontext.favoriteDateien, Id]))
        } else {
            kontext.favoriteDateien.delete(Id)
            kontext.setFavoriteDateien(new Set([...kontext.favoriteDateien]))
        }
    }
}

export default FavoriteEintragen
