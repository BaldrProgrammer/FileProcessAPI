import './SortButton.css'

function SortButton(props) {
    function sortButton(parameter) {
        if (parameter === 'Name') {
            const neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => a.name.localeCompare(b.name))
            const neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => a.name.localeCompare(b.name))
            props.kontext.setOrdnerListe(neuOrdnerListe)
            props.kontext.setDateiListe(neuDateiListe)
        } else if (parameter === 'Änderung') {
            function getIso(letztAnderung) {
                console.log('20' + letztAnderung.split(' ')[0].split('.').reverse().join('-') + 'T' + letztAnderung.split(' ')[1] + ':00' + 'Z')
                return '20' + letztAnderung.split(' ')[0].split('.').reverse().join('/') + 'T' + letztAnderung.split(' ')[1] + ':00' + 'Z'
            }

            const neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => getIso(a.letztAnderung).localeCompare(getIso(b.letztAnderung)))
            const neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => getIso(a.letztAnderung).localeCompare(getIso(b.letztAnderung)))
            props.kontext.setOrdnerListe(neuOrdnerListe)
            props.kontext.setDateiListe(neuDateiListe)
        } else if (parameter === 'Größe') {
            const neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => {return a.grosse - b.grosse})
            props.kontext.setDateiListe(neuDateiListe)
        }
    }

    return (
        <button className={props.text === 'Name' ? 'NameSortButton' : 'SortButton'} onClick={() => sortButton(props.text)}>
            {props.text}
        </button>
    )
}

export default SortButton
