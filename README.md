Reflexión-ivan criollo
¿Cómo mejoraría la implementación de useFetch?

Después de trabajar con el hook useFetch, me di cuenta de que funciona bien para obtener datos, pero todavía se podría mejorar varias cosas.
Por ejemplo, sería útil que no solo sirva para GET, sino que también permita enviar datos, actualizar o eliminar. Así evitaríamos tener que escribir fetch manualmente en otros componentes.

Otra mejora importante sería manejar mejor los errores. A veces es difícil saber si falló por la red, por la API o por otro motivo. Si el hook devolviera mensajes más claros sería más fácil depurar.

También pienso que sería bueno cancelar la petición si el usuario cambia de vista antes de que termine, para evitar esos errores de "estado actualizado después de desmontar el componente", incluso se podría agregar una especie de “caché” simple para no hacer la misma petición varias veces si ya tenemos los datos.

## En conclusion, el hook esta bien, pero si se puede volver mas completo y reutilizable.

---

---

En el formulario de crear/editar un post
¿Qué hacemos para actualizar el estado sin manejar cada campo por separado?

En el formulario usamos un solo estado, que es un objeto con todos los datos del post.
En vez de tener setTitle, setBody, setUserId, etc., usamos una sola función que actualiza cualquier campo dependiendo del name del input.

Básicamente, cuando el usuario escribe en un input, usamos la misma función handleChange para actualizar el estado. Esto hace que el formulario sea mucho más fácil de manejar, especialmente si luego queremos agregar más campos.

Me parece una forma mucho más limpia y ordenada de trabajar, porque evita tener múltiples estados y muchas funciones diferentes para cada input.
