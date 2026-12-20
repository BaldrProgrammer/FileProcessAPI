function objektLoeschen(props) {
    console.log(props)
    const Ids = props.ids ? new Set(props.ids) : new Set([props.kontext.menu.id])
    let loschenIndex

    for (const Id of Ids) {
        if (Id.split('__')[0] === 'Ordner') {
            loschenIndex = props.kontext.ordnerListe
                .findIndex((i) => { return i.id === Id })
            props.kontext.ordnerListe.splice(loschenIndex, 1)
        } else if (Id.split('__')[0] === 'Datei') {
            loschenIndex = props.kontext.dateiListe
                .findIndex((i) => { return i.id === Id })
            props.kontext.dateiListe.splice(loschenIndex, 1)
        }
        props.kontext.objekteAusgewahlt.delete(Id)
        props.kontext.setObjekteAusgewahlt(new Set([...props.kontext.objekteAusgewahlt]))
    }
}

export default objektLoeschen
