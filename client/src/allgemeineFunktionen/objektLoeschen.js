function objektLoeschen(props) {
    let loschenIndex
    console.log(props.kontext)
    if (props.kontext.menu.id.split('__')[0] === 'Ordner') {
        loschenIndex = props.kontext.ordnerListe
            .findIndex((i) => { return i.id === props.kontext.menu.id })
        props.kontext.ordnerListe.splice(loschenIndex, 1)
    } else if (props.kontext.menu.id.split('__')[0] === 'Datei') {
        loschenIndex = props.kontext.dateiListe
            .findIndex((i) => { return i.id === props.kontext.menu.id })
        props.kontext.dateiListe.splice(loschenIndex, 1)
    }
    props.kontext.objekteAusgewahlt.delete(props.kontext.menu.id)
    props.kontext.setObjekteAusgewahlt(new Set([...props.kontext.objekteAusgewahlt]))
}

export default objektLoeschen
