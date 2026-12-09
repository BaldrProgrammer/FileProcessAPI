import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import {
    HerunterladenPunkt,
    TeilenPunkt,
    FavoritenPunkt,
    UmbenennenPunkt,
    KopierenPunkt,
    EinfugenPunkt,
    AusschneidenPunkt,
    EigenschaftenPunkt,
    LoschenPunkt
} from '../KontextMenuPunkt/KontextMenuPunkt.jsx'
import './OrdnerDateiKontextMenu.css'

function OrdnerDateiKontextMenu(props) {
    const context = useContext(HauptContext)

    return (
        <div className='KontextMenu' style={{left: context.menu.x<1670 ? context.menu.x : context.menu.x-250, top: context.menu.y<660 ? context.menu.y : context.menu.y-306}} onClick={(e) => {
            e.stopPropagation();
            props.setMenu(null);
        }}>
            <HerunterladenPunkt/>
            <hr/>
            <TeilenPunkt/>
            <FavoritenPunkt kontext={context}/>
            <hr/>
            <UmbenennenPunkt/>
            <KopierenPunkt/>
            <EinfugenPunkt/>
            <AusschneidenPunkt/>
            <hr/>
            <EigenschaftenPunkt/>
            <LoschenPunkt/>
        </div>
    );
}

export default OrdnerDateiKontextMenu
