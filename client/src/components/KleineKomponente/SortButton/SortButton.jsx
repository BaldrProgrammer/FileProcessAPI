import './SortButton.css'
import pfeilHoch from '../../../assets/sortButtonIcon/sortPfeilHoch.png'
import pfeilRunter from '../../../assets/sortButtonIcon/sortPfeilRunter.png'

function SortButton(props) {
    const [sortFeld, sortRichtung] = props.kontext.aktuellSort.split('__')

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
            { sortFeld === props.text ?
                <img src={
                    props.kontext.aktuellSort.split('__')[0] === props.text ?
                        (props.kontext.aktuellSort.split('__')[1] === 'Hoch' ? pfeilHoch : props.kontext.aktuellSort.split('__')[1] === 'Runter' ? pfeilRunter : null) :
                        null
                }
                     alt='' className='SortButtonIcon'  width='15px' height='15px'></img>
            : null }

        </button>
    )
}

export default SortButton
