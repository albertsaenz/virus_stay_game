# virus_stay_game
Juego
en donde tienes que recoger a tus amigos que no se quedaron en casa, recoger amigos suma puntos


## Cómo jugarlo en local

Hecho con [Phaser 4](https://phaser.io). La carpeta `node_modules` no se sube a git, así que primero instala las dependencias:

```bash
npm install
```

Luego sírvelo con cualquier servidor HTTP (abrir `index.html` directamente no funciona porque usa módulos ES):

```bash
python3 -m http.server 8080
```

Y abre http://localhost:8080.

### Controles

- **Teclado:** flechas o A/D para moverse; flecha arriba, W o Espacio para saltar.
- **Móvil:** botones táctiles en pantalla (juega en horizontal).
