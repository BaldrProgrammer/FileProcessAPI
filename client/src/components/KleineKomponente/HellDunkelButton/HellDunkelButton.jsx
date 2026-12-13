import icon from '../../../assets/dunkelthema.png'
import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import './HellDunkelButton.css'

function HellDunkelButton({ setThema }) {
    const kontext = useContext(HauptContext)
    function modusWechseln() {
        setThema(kontext.thema === 'hell' ? 'dunkel' : 'hell')
    }

    return (
        <img className={`HellDunkelButton ${kontext.thema === 'hell' ? 'hell' : 'dunkel'}`} onClick={modusWechseln} src={icon} alt='' width='50px' height='50px'/>
    )
}

export default HellDunkelButton
