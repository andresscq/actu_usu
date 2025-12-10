import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

function DetallePost() {
  const { id } = useParams();

  const { data: post, loading, error } = useFetch(`/api/posts/${id}`);

  const { data: usuario } = useFetch(post ? `/api/users/${post.userId}` : null);

  if (loading) return <p>Cargando post...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!post) return <p>No se encontró el post</p>;

  return (
    <div>
      <Link to="/">← Volver</Link>

      <h2>{post.title}</h2>
      <p>{post.body}</p>

      {/* Información del usuario */}
      {usuario && (
        <div className="info-usuario-post">
          <h3>👤 Autor del Post</h3>
          <p>
            <strong>Nombre:</strong> {usuario.name}
          </p>
          <p>
            <strong>Email:</strong> {usuario.email}
          </p>
          <p>
            <strong>Username:</strong> @{usuario.username}
          </p>
        </div>
      )}
    </div>
  );
}

export default DetallePost;
