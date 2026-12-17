import './SortButton.css'
import pfeilHoch from '../../../assets/sortButtonIcon/sortPfeilHoch.png'

function SortButton(props) {
    function sortButton(parameter) {
        if (parameter === 'Name') {
            let neuOrdnerListe
            let neuDateiListe
            if (props.kontext.aktuellSort === 'Name__Hoch') {
                neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => b.name.localeCompare(a.name))
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => b.name.localeCompare(a.name))
                props.kontext.setAktuellSort('Name__Runter')
            } else {
                neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => a.name.localeCompare(b.name))
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => a.name.localeCompare(b.name))
                props.kontext.setAktuellSort('Name__Hoch')
            }
            props.kontext.setOrdnerListe(neuOrdnerListe)
            props.kontext.setDateiListe(neuDateiListe)
        }
        else if (parameter === 'Änderung') {
            function getIso(letztAnderung) {
                return '20' + letztAnderung.split(' ')[0].split('.').reverse().join('/') + 'T' + letztAnderung.split(' ')[1] + ':00' + 'Z'
            }
            let neuOrdnerListe
            let neuDateiListe
            if (props.kontext.aktuellSort === 'Änderung__Hoch') {
                neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => getIso(b.letztAnderung).localeCompare(getIso(a.letztAnderung)))
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => getIso(b.letztAnderung).localeCompare(getIso(a.letztAnderung)))
                props.kontext.setAktuellSort('Änderung__Runter')
            } else {
                neuOrdnerListe = props.kontext.ordnerListe.toSorted((a, b) => getIso(a.letztAnderung).localeCompare(getIso(b.letztAnderung)))
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => getIso(a.letztAnderung).localeCompare(getIso(b.letztAnderung)))
                props.kontext.setAktuellSort('Änderung__Hoch')
            }
            props.kontext.setOrdnerListe(neuOrdnerListe)
            props.kontext.setDateiListe(neuDateiListe)
        }
        else if (parameter === 'Größe') {
            let neuDateiListe
            if (props.kontext.aktuellSort === 'Größe__Hoch') {
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => {return b.grosse - a.grosse})
                props.kontext.setAktuellSort('Größe__Runter')
            } else {
                neuDateiListe = props.kontext.dateiListe.toSorted((a, b) => {return a.grosse - b.grosse})
                props.kontext.setAktuellSort('Größe__Hoch')
            }
            props.kontext.setDateiListe(neuDateiListe)
        }
    }

    return (
        <button className={props.text === 'Name' ? 'NameSortButton' : 'SortButton'} onClick={() => sortButton(props.text)}>
            {props.text}
            <img className='SortButtonIcon' src={pfeilHoch} alt='' width='15px' height='15px'></img>
        </button>
    )
}

export default SortButton
