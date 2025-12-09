import { Link } from "react-router-dom";

export default function CharacterCard({ char }) {
  return (
    <Link to={`/character/${char.id}`} className="card">
      <img src={char.image} alt={char.name} />
      <h3>{char.name}</h3>
      <p>{char.status}</p>
    </Link>
  );
}