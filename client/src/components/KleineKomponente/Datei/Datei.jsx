import {useContext, useState} from "react";
import {HauptContext} from "../../../context/HauptContext.js";
import './Datei.css'
import abbildungIcon from '../../../assets/dateiIcon/dateiIconBild.png'
import audioIcon from '../../../assets/dateiIcon/dateiIconAudio.png'
import videoIcon from '../../../assets/dateiIcon/dateiIconVideo.png'
import textIcon from '../../../assets/dateiIcon/dateiIconText.png'
import AuswahlenCheckbox from "../AuswahlenCheckbox/AuswahlenCheckbox.jsx";
import FavoritenButton from "../FavoritenButton/FavoritenButton.jsx";

const DATEIENDUNGEN_UND_ICONS = {
    txt: textIcon,

    jpg: abbildungIcon,
    jpeg: abbildungIcon,
    png: abbildungIcon,
    webm: abbildungIcon,
    svg: abbildungIcon,

    mp3: audioIcon,
    m4a: audioIcon,
    wav: audioIcon,
    ogg: audioIcon,

    mp4: videoIcon,
    mov: videoIcon,
    mkv: videoIcon,
    avi: videoIcon,
}

function Datei(props) {
    const kontext = useContext(HauptContext)
    const [istAktiv, setIstAktiv] = useState(false)

    let MfI = 'B'
    let grosse = props.args.grosse
    if (grosse >= 1000) {
        MfI = 'KB'
        grosse /= 1000
    }
    if (grosse >= 1000) {
        MfI = 'MB'
        grosse /= 1000
    }
    if (grosse >= 1000) {
        MfI = 'GB'
        grosse /= 1000
    }

    let icon
    if (props.args.name.includes('.')) {
        icon = DATEIENDUNGEN_UND_ICONS[props.args.name.split('.').at(-1)]
    } else {
        icon = textIcon
    }

    function ordnerMausEin() {
        setIstAktiv(true)
    }

    function ordnerMausAus() {
        setIstAktiv(false)
    }

    function dateiWahlen(e) {
        e.stopPropagation();
        props.setMenu(null)
        if (e.ctrlKey || e.metaKey) {
            kontext.setObjekteAusgewahlt(new Set([...kontext.objekteAusgewahlt, props.args.id]))
        } else if (e.shiftKey) {
            const Objekte = [...kontext.ordnerListe, ...kontext.dateiListe]
            let objekteIndizes = [
                Objekte.findIndex((obj) => {return obj.id === ([...kontext.objekteAusgewahlt][0] ?? props.args.id)}),
                Objekte.findIndex((obj) => {return obj.id === props.args.id})
            ].sort()
            let ausgewahltIndizes = []
            for (const Obj of Objekte.slice(objekteIndizes[0], objekteIndizes[1]+1)) {
                ausgewahltIndizes.push(Obj.id)
            }
            kontext.setObjekteAusgewahlt(new Set(ausgewahltIndizes))
        } else {
            kontext.setObjekteAusgewahlt(new Set([props.args.id]))
        }
    }

    function dateiOffnen(dateiPfad) {
        console.log(`${dateiPfad} öffnet sich`)
    }


    return (
        <div  className={`dateiVerpackung ${kontext.objekteAusgewahlt.has(props.args.id) ? 'ausgewahlt' : ''}`}
              ref={props.ref} onContextMenu={(e) => {props.handleContextMenu(e, { id: props.args.id })}}
              onClick={dateiWahlen}
              onDoubleClick={() => dateiOffnen(props.args.dateiPfad)}
              onMouseEnter={ordnerMausEin}
              onMouseLeave={ordnerMausAus}
        >
            <div className="datei">
                <div className="AuswahlenCheckboxVerpackung">
                    {(istAktiv ||
                        kontext.objekteAusgewahlt.size > 0 ||
                        kontext.objekteAusgewahlt.size > 0) && <AuswahlenCheckbox id={props.args.id} typ='Objekt'/>}
                </div>
                <div className="dateiIconVerpackung">
                    <img className='dateiIcon' src={icon} alt='' width='20px' height='20px'/>
                </div>
                <div className='dateiName'>{props.args.name}</div>
                <div className="favoritenButtonVerpackung">
                    {(istAktiv ||
                        kontext.objekteAusgewahlt.size > 0 ||
                        kontext.objekteAusgewahlt.size > 0) && <FavoritenButton id={props.args.id} setFavoriteObjekte={kontext.setFavoriteObjekte}/>}
                </div>
                <div className='dateiAnderung'>{props.args.letztAnderung}</div>
                <div className='dateiGrosse'>{grosse % 1 === 0 ? grosse : grosse.toFixed(1)}{MfI}</div>
            </div>
        </div>
    )
}


export default Datei
