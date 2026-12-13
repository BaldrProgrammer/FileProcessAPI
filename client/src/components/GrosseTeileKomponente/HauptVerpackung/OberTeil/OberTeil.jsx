import Suchenfeld from "../../../../components/KleineKomponente/Suchenfeld/Suchenfeld.jsx";
import HellDunkelButton from "../../../../components/KleineKomponente/HellDunkelButton/HellDunkelButton.jsx";
import './OberTeil.css'

function OberTeil({ kontext }) {
    return (
        <div className='oberTeil'>
            <Suchenfeld/>
            <div className='oberButtonsTeil'>
                <HellDunkelButton setThema={kontext.setThema}/>
            </div>
        </div>
    )
}

export default OberTeil
