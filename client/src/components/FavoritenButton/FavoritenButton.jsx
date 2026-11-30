import './FavoritenButton.css'

function FavoritenButton() {
    function favoriteEintragen() {
        console.log('FavoritenButton')
    }

    return (
        <div className='FavoritenButtonVerpackung'>
            <button className='FavoritenButton nichtFavoriten' onClick={favoriteEintragen}></button>
        </div>
    )
}

export default FavoritenButton
