import './SortButton.css'

function SortButton(props) {
    function sortButton(parameter) {
        if (parameter === 'Name') {
            console.log('Name')
        } else if (parameter === 'Änderung') {
            console.log('Änderung')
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
