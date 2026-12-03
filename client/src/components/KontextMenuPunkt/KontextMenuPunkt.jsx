import {useContext} from "react";
import {HauptContext} from "../../context/HauptContext.js";
import './KontextMenuPunkt.css'
import herunterladenIcon from '../../assets/punktIcon/punktIconHerunterladen.png'
import teilenIcon from '../../assets/punktIcon/punktIconTeilen.png'
import favoritenIcon from '../../assets/punktIcon/punktIconFavoriten.png'
import umbenennenIcon from '../../assets/punktIcon/punktIconUmbenennen.png'
import kopierenIcon from '../../assets/punktIcon/punktIconKopieren.png'
import einfugenIcon from '../../assets/punktIcon/punktIconEinfugen.png'
import ausschneidenIcon from '../../assets/punktIcon/punktIconAusschneiden.png'
import eigenschaftenIcon from '../../assets/punktIcon/punktIconEigenschaften.png'
import loschenIcon from '../../assets/punktIcon/punktIconLoschen.png'

const BUTTONS_UND_ICONS = {
    Herunterladen: herunterladenIcon,
    Teilen: teilenIcon,
    Favoriten: favoritenIcon,
    Umbenennen: umbenennenIcon,
    Kopieren: kopierenIcon,
    Einfugen: einfugenIcon,
    Ausschneiden: ausschneidenIcon,
    Eigenschaften: eigenschaftenIcon,
    Loschen: loschenIcon
}

function KontextMenuPunkt(props) {
    const kontext = useContext(HauptContext)
    let iconSchlussel = props.text.replace('ü', 'u').replace('ö', 'o')

    return (
        <button className='KontextMenuPunkt' onClick={() => {props.onClick(kontext)}}>
            <img src={BUTTONS_UND_ICONS[iconSchlussel]} alt='' width='30px'/>
            {props.text}
        </button>
    )
}

function HerunterladenPunkt() {
    function herunterladen(kontext) {
        console.log(`HerunterladenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Herunterladen' onClick={herunterladen}/>
    )
}

function TeilenPunkt() {
    function teilen(kontext) {
        console.log(`TeilenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Teilen' onClick={teilen}/>
    )
}

function FavoritenPunkt() {
    function favoriten(kontext) {
        const Typ = kontext.menu.id.split('__')[0]
        const Id = kontext.menu.id.split('__')[1]
        if (Typ === 'Ordner') {
            if (!kontext.favoriteOrdnern.has(Id)) {
                kontext.setFavoriteOrdnern(new Set([...kontext.favoriteOrdnern, Id]))
                console.log(kontext.favoriteOrdnern)
            } else {
                console.log(kontext.favoriteOrdnern.keys())
                kontext.favoriteOrdnern.delete(Id)
                kontext.setFavoriteOrdnern(new Set([...kontext.favoriteOrdnern]))
            }
        } else if (Typ === 'Datei') {
            if (!kontext.favoriteDateien.has(Id)) {
                kontext.setFavoriteDateien(new Set([...kontext.favoriteDateien, Id]))
            } else {
                kontext.favoriteDateien.delete(Id)
                kontext.setFavoriteDateien(new Set([...kontext.favoriteDateien]))
            }
        }
    }

    return (
        <KontextMenuPunkt text='Favoriten' onClick={favoriten}/>
    )
}

function UmbenennenPunkt() {
    function umbenennen(kontext) {
        console.log(`UmbenennenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Umbenennen' onClick={umbenennen}/>
    )
}

function KopierenPunkt() {
    function kopieren(kontext) {
        console.log(`KopierenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Kopieren' onClick={kopieren}/>
    )
}

function EinfugenPunkt() {
    function einfugen(kontext) {
        console.log(`EinfugenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Einfügen' onClick={einfugen}/>
    )
}

function AusschneidenPunkt() {
    function ausschneiden(kontext) {
        console.log(`AusschneidenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Ausschneiden' onClick={ausschneiden}/>
    )
}

function EigenschaftenPunkt() {
    function eigenschaften() {
        console.log('EigenschaftenPunkt')
    }

    return (
        <KontextMenuPunkt text='Eigenschaften' onClick={eigenschaften}/>
    )
}

function LoschenPunkt() {
    function loschen(kontext) {
        console.log(`LoschenPunkt auf ${kontext.menu.id.split('__')[0]} mit ID = ${kontext.menu.id.split('__')[1]}`)
    }

    return (
        <KontextMenuPunkt text='Löschen' onClick={loschen}/>
    )
}

export {
    HerunterladenPunkt,
    TeilenPunkt,
    FavoritenPunkt,
    UmbenennenPunkt,
    KopierenPunkt,
    EinfugenPunkt,
    AusschneidenPunkt,
    EigenschaftenPunkt,
    LoschenPunkt
}
