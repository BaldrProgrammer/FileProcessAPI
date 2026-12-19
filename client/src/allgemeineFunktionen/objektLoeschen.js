function objektLoeschen({ kontext }) {
    let loschenIndex
    console.log(kontext)
    if (kontext.menu.id.split('__')[0] === 'Ordner') {
        loschenIndex = kontext.ordnerListe
            .findIndex((i) => { return i.id === kontext.menu.id })
        kontext.ordnerListe.splice(loschenIndex, 1)
    } else if (kontext.menu.id.split('__')[0] === 'Datei') {
        loschenIndex = kontext.dateiListe
            .findIndex((i) => { return i.id === kontext.menu.id })
        kontext.dateiListe.splice(loschenIndex, 1)
    }
    kontext.objekteAusgewahlt.delete(kontext.menu.id)
    kontext.setObjekteAusgewahlt(new Set([...kontext.objekteAusgewahlt]))
}

export default objektLoeschen
