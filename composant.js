import { Card } from "react-bootstrap";
const player =({name,position,team,nationality,jerseyNumber,age,Image}) => {
    return (
        <Card>
            <Card.Img variant="top" src={Image} />
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Text>
                    <p>Position: {position}</p>
                    <p>Team: {team}</p>
                    <p>Nationality: {nationality}</p>
                    <p>Jersey Number: {jerseyNumber}</p>
                    <p>Age: {age}</p>
                </Card.Text>
            </Card.Body>
        </Card>
    );
};
// default props
player.defaultProps = {
    name: "Unknown",
    position: "Unknown",
    team: "Unknown",
    nationality: "Unknown",
    jerseyNumber: 0,
    age: 0,
    Image: ""
};
export default player;