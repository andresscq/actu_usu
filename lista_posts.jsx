import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

function ListaPosts() {
  const { data: posts, loading, error } = useFetch("/api/posts");
  const { data: usuarios } = useFetch("/api/users");

  const [filtroUsuario, setFiltroUsuario] = useState("");

  if (loading) return <p>Cargando posts...</p>;
  if (error) return <p>Error: {error}</p>;

  const postsFiltrados = filtroUsuario
    ? posts.filter((p) => p.userId === Number(filtroUsuario))
    : posts;

  return (
    <div>
      <h2>📄 Lista de Posts</h2>

      {/* Filtro por usuario */}
      <label>Filtrar por usuario:</label>
      <select
        value={filtroUsuario}
        onChange={(e) => setFiltroUsuario(e.target.value)}
      >
        <option value="">-- Todos --</option>
        {usuarios?.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>

      <div className="posts-grid">
        {postsFiltrados.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 100)}...</p>
            <Link to={`/posts/${post.id}`}>Leer más</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaPosts;
