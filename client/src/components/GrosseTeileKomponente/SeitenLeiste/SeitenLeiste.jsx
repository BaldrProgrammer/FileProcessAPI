import Logo from '../../../components/KleineKomponente/Logo/Logo.jsx'
import SeitenButton from "../../../components/KleineKomponente/SeitenButton/SeitenButton.jsx";
import './SeitenLeiste.css'

function SeitenLeiste() {
    return (
        <aside className='seitenLeiste'>
            <Logo/>
            <div className="seitenButtonsTeil">
                <SeitenButton text="Neu" istNeuButton={true}/>
                <SeitenButton text="Favoriten"/>
                <SeitenButton text="Kürzlich"/>
                <SeitenButton text="Geteilt"/>
                <SeitenButton text="Freunden"/>
                <SeitenButton text="Papierkorb"/>
            </div>
            <div className="speicherTeil">

            </div>
        </aside>
    )
}

export default SeitenLeiste
