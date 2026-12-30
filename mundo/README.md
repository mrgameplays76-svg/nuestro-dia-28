# Nuestro Mundo 1.0

El escenario es independiente del álbum. Servir esta carpeta con un servidor estático y abrir index.html. El juego toma Phaser 3.90.0 con verificación de integridad y conserva un renderizador Canvas si el motor no se carga. No necesita claves ni archivos privados.

Para editar game.ts, usar Node 24 y ejecutar `node build.mjs` desde esta carpeta. Incluir el game.js generado al publicar. El proceso elimina los tipos de TypeScript sin comprobarlos.

En acceso directo, la partida de demostración se guarda en el navegador. Desde el portal, la posición, las flores, la decoración y el zoom se guardan por perfil. La presencia usa el canal cifrado ya disponible en el portal. Solo se intercambia la posición, sin fotos, credenciales ni archivos de audio.

El contador en Ayuda mide cuadros dibujados. Usar el mismo zoom y la misma ruta para comparar dispositivos.
