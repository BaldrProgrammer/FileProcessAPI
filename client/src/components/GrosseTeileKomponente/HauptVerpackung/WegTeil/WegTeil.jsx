import WegButton from "../../../../components/KleineKomponente/WegButton/WegButton.jsx";
import './WegTeil.css'

function WegTeil({ kontext }) {
    return (
        <div className='wegTeil'>
            <div className='wegDiv'>
                <WegButton text="⏴" welscheSeitePfeil=" LinkerPfeil"/>
                {kontext.aktuellPfad.split('/').toSpliced(0, 1).map((ordnerName, index) =>
                    <WegButton text={ordnerName}
                               ordnerPfad={kontext.aktuellPfad.split('/').toSpliced(0, 1).slice(0, index + 1)}
                               idid={index} setAktuellPfad={kontext.setAktuellPfad} key={index}/>
                )}
                <WegButton text="⏵" welscheSeitePfeil=" RechterPfeil"/>
            </div>
        </div>
    )
}

export default WegTeil
