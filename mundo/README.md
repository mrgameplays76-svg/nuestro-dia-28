# Nuestro Mundo 3.0

El escenario es independiente del álbum. Servir esta carpeta con un servidor estático y abrir index.html. El juego toma Phaser 3.90.0 con verificación de integridad y conserva un renderizador Canvas si el motor no se carga. No necesita claves ni archivos privados.

Para editar game.ts, usar Node 24 y ejecutar `node build.mjs` desde esta carpeta. Incluir el game.js generado al publicar. El proceso elimina los tipos de TypeScript sin comprobarlos.

En acceso directo, la partida de demostración se guarda en el navegador. Desde el portal, la posición, las flores, la decoración y el zoom se guardan por perfil. La presencia usa el canal cifrado ya disponible en el portal. El juego intercambia posición, apariencia, gesto y distribución del interior. No envía fotos, credenciales ni archivos de audio. Cada mueble, acabado y mascota tiene su propio contador. Para cambios simultáneos en el mismo elemento desempata el perfil. Cuando dos posiciones son incompatibles puede volver un mueble al inventario.

El contador en Ayuda mide cuadros dibujados. Usar el mismo zoom y la misma ruta para comparar dispositivos.

La puerta permite pasar del valle a la casa. Decorar permite seleccionar un objeto, cambiar su orientación, guardarlo o ubicarlo en una casilla libre. Mueble › recorre también los objetos guardados. El editor reserva la salida y comprueba que el piso libre siga conectado.

Desde el portal se puede activar la radio al acercarse al equipo de la cabaña. El botón de ayuda permite cambiar ropa, ambiente y rendimiento. Los valores de FPS son límites solicitados, sujetos a la pantalla, el navegador y el dispositivo.

Mapa permite caminar hasta seis paradas del valle. La acción inferior activa cada destino al llegar. En el río hay que volver a pulsar al picar. Las frutillas crecen en un minuto y no caducan. Cada perfil conserva monedas, bufanda y visitas. El día 28 de Chile hay luces y una insignia en el mirador. La mascota y la decoración se comparten desde el portal. Su posición de seguimiento se dibuja localmente. Los mensajes e invitaciones son temporales. La energía, la saciedad y la diversión solo bajan durante el juego activo y no bloquean acciones.

Probar la combinación de dos partidas con Node 24 mediante `node test.mjs`.
