import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import OberTeil from "./OberTeil/OberTeil.jsx";
import WegTeil from "./WegTeil/WegTeil.jsx";
import SortTeil from "./SortTeil/SortTeil.jsx";
import ObjekteTeil from "./ObjekteTeil/ObjekteTeil.jsx";
import './HauptVerpackung.css'

function HauptVerpackung() {
    const kontext = useContext(HauptContext)
    return (
        <main className='HauptVerpackung'>
            <OberTeil kontext={kontext}/>
            <WegTeil kontext={kontext}/>
            <SortTeil kontext={kontext}/>
            <ObjekteTeil kontext={kontext}/>
        </main>
    )
}

export default HauptVerpackung
