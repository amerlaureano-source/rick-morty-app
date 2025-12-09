import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CharacterDetail() {
  const { id } = useParams();
  const [char, setChar] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(data => setChar(data));
  }, [id]);

  if (!char) return <p>Cargando...</p>;

  return (
    <div className="detail">
      <img src={char.image} />
      <h2>{char.name}</h2>
      <p>Estado: {char.status}</p>
      <p>Especie: {char.species}</p>
      <p>Origen: {char.origin?.name}</p>
    </div>
  );
}