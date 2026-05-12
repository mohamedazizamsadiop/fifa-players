import Player from './composant';
import players from './players';

const PlayersList = () => {
    return (
        <div style={{display: 'flex' , justifyContent: 'center' , flexWrap: 'wrap'}}>
            {players.map(player => (
                <Player key={player.id} {...player} />
            ))}
        </div>
    );
};
export default PlayersList;