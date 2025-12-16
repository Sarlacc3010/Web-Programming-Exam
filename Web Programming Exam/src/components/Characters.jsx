import { useState, useEffect } from 'react'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

const fetchCharacters = async (page) => {
  const res = await axios.get(`https://swapi.dev/api/people/?page=${page}`)
  return res.data
}

export default function Characters() {
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['characters', page],
    queryFn: () => fetchCharacters(page)
  })

  useEffect(() => {
    refetch()
  }, [page])

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <p>Error al cargar</p>

  return (
    <div style={{ padding: 20 }}>
      <h2>Personajes</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {data.results.map(char => (
          <div key={char.name} style={{ border: '1px solid #ccc', padding: 10 }}>
            <h4>{char.name}</h4>
            <p>Altura: {char.height}</p>
            <p>Peso: {char.mass}</p>
            <p>Género: {char.gender}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button disabled={!data.previous} onClick={() => setPage(page - 1)}>Anterior</button>
        <span style={{ margin: '0 10px' }}>Página {page}</span>
        <button disabled={!data.next} onClick={() => setPage(page + 1)}>Siguiente</button>
      </div>
    </div>
  )
}
