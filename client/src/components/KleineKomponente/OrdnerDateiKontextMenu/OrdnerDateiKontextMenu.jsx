import {useContext} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import {
    HerunterladenPunkt,
    TeilenPunkt,
    FavoritenPunkt,
    UmbenennenPunkt,
    KopierenPunkt,
    EinfugenPunkt,
    AusschneidenPunkt,
    EigenschaftenPunkt,
    LoeschenPunkt
} from '../KontextMenuPunkt/KontextMenuPunkt.jsx'
import './OrdnerDateiKontextMenu.css'

function OrdnerDateiKontextMenu(props) {
    const kontext = useContext(HauptContext)

    return (
        <div className='KontextMenu' style={{left: kontext.menu.x<1670 ? kontext.menu.x : kontext.menu.x-250, top: kontext.menu.y<660 ? kontext.menu.y : kontext.menu.y-306}} onClick={(e) => {
            e.stopPropagation();
            props.setMenu(null);
        }}>
            <HerunterladenPunkt/>
            <hr/>
            <TeilenPunkt/>
            <FavoritenPunkt kontext={kontext}/>
            <hr/>
            <UmbenennenPunkt/>
            <KopierenPunkt/>
            <EinfugenPunkt/>
            <AusschneidenPunkt/>
            <hr/>
            <EigenschaftenPunkt/>
            <LoeschenPunkt kontext={kontext}/>
        </div>
    );
}

export default OrdnerDateiKontextMenu
