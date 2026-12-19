function objektWahlen(props) {
    props.e.stopPropagation();
    props.kontext.setMenu(null)
    if (props.e.ctrlKey || props.e.metaKey) {
        props.kontext.setObjekteAusgewahlt(new Set([...props.kontext.objekteAusgewahlt, props.args.id]))
    } else if (props.e.shiftKey) {
        const Objekte = [...props.kontext.ordnerListe, ...props.kontext.dateiListe]
        let objekteIndizes = [
            Objekte.findIndex((obj) => {return obj.id === ([...props.kontext.objekteAusgewahlt][0] ?? props.args.id)}),
            Objekte.findIndex((obj) => {return obj.id === props.args.id})
        ].sort()
        let ausgewahltIndizes = []
        for (const Obj of Objekte.slice(objekteIndizes[0], objekteIndizes[1]+1)) {
            ausgewahltIndizes.push(Obj.id)
        }
        props.kontext.setObjekteAusgewahlt(new Set(ausgewahltIndizes))
    } else {
        props.kontext.setObjekteAusgewahlt(new Set([props.args.id]))
    }
}

export default objektWahlen
