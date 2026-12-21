import SortButton from "../../../../components/KleineKomponente/SortButton/SortButton.jsx";
import AuswahlenCheckbox from "../../../../components/KleineKomponente/AuswahlenCheckbox/AuswahlenCheckbox.jsx";
import AuswahlenButton from "../../../../components/KleineKomponente/AuswahlenButton/AuswahlenButton.jsx";
import './SortTeil.css'

function SortTeil({ kontext }) {
    return (
        <div className="sortTeil">
            <div className="AuswahlenAlleVerpackung">
                <AuswahlenCheckbox typ='Haupt' id=''/>
            </div>
            {kontext.objekteAusgewahlt.size === 0 ?
                <div className="sortButtons">
                    <SortButton kontext={kontext} text='Name'/>
                    <SortButton kontext={kontext} text='Änderung'/>
                    <SortButton kontext={kontext} text='Größe'/>
                </div> :
                <div className="AuswahlenButtons" onClick={(e) => {e.stopPropagation()}}>
                    <p>{kontext.objekteAusgewahlt.size} Objekt{kontext.objekteAusgewahlt.size === 1 ? '' : 'e'} ausgewählt</p>
                    <AuswahlenButton typ='herunterladen'/>
                    <AuswahlenButton typ='teilen'/>
                    <AuswahlenButton typ='link'/>
                    <AuswahlenButton typ='favoriten'/>
                    <AuswahlenButton typ='kopieren'/>
                    <AuswahlenButton typ='loeschen'/>
                </div>
            }
        </div>
    )
}

export default SortTeil
