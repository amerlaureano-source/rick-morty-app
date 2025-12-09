import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";
import { useSearchParams } from "react-router-dom";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?name=${search}`)
      .then(res => res.json())
      .then(data => setCharacters(data.results || []));
  }, [search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    setSearchParams({ search: query });
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <input name="search" defaultValue={search} placeholder="Buscar..." />
        <button>Buscar</button>
      </form>

      <div className="grid">
        {characters.map((c) => (
          <CharacterCard key={c.id} char={c} />
        ))}
      </div>
    </div>
  );
}
