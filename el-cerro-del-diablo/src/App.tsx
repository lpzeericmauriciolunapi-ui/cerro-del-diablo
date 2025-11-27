import React from "react";
import "./App.css";

// Importa las imágenes desde la carpeta src/
import quietoImage from "./quieto.png";
import sprite0Image from "./sprite_0.png";

const App: React.FC = () => {
  return (
    <div className="app">
      <div className="overlay"></div>

      <header className="header">
        <div className="logo">
          <span className="logo-icon">CD</span>
          <span className="logo-title">El Cerro del Diablo</span>
        </div>

        <div className="menu">
          <button className="btn outline">Historia</button>
          <button className="btn primary">Descargar</button>
        </div>
      </header>

      <main className="content">
        <h1 className="title">
          Enfrenta al Supay en las montañas más peligrosas de Bolivia
        </h1>

        {/* Contenedor con Flexbox para separar el contenido de la barra lateral */}
        <div className="content-container">
          {/* Contenedor de texto e imagen (quieto.png) */}
          <div className="main-content">
            <div className="text-image-container">
              <p className="subtitle">
                Adiel, un escalador andino, debe ascender las cumbres sagradas para
                desterrar al Diablo, quien ha corrompido el agua y condenado a su
                pueblo a la sequía. Desde el Huayna Potosí hasta el Sajama, cada
                montaña será un combate psicológico, físico y espiritual.
              </p>

              {/* Imagen de quieto.png */}
              <img src={quietoImage} alt="Quieto" className="quieto-image" />
            </div>

            <button className="download-btn main-download">Descargar Juego</button>

            {/* Contenedor para el texto "Sinopsis" y la imagen "sprite_0.png" */}
            <div className="text-image-container">
              <div className="story-box">
                <h2>Sinopsis</h2>
                <p>
                  El pequeño pueblo de Adiel sufre una sequía antinatural. Los ríos de
                  deshielo han desaparecido y las tierras se han vuelto estériles. Los
                  ancianos confirman que el Supay (Tío) ha ascendido a las cimas,
                  usando las montañas como su trono de corrupción.
                  <br />
                  <br />
                  Para salvar a su pueblo, Adiel deberá enfrentar tormentas,
                  alucinaciones, vientos huracanados y el mal de altura. Pero su
                  espíritu indomable podría ser la única fuerza capaz de desafiar al
                  mal.
                </p>
              </div>

              {/* Imagen de sprite_0.png */}
              <img src={sprite0Image} alt="Sprite 0" className="sprite-image" />
            </div>

            {/* Nueva sección de desarrollo del videojuego */}
            <div className="development-section">
              <div className="developer-card">
                <h2>Eric Mauricio Luna Pinto (Scrum Master)</h2>
                <div className="developer-content">
                  <div className="developer-info">
                    <h3>Contribuciones al Proyecto</h3>
                    <ul>
                      <li>🎯 <strong>Scrum Master:</strong> Organización y coordinación del equipo de desarrollo</li>
                      <li>💡 <strong>Diseño de Mecánicas:</strong> Ideación de sistemas de juego innovadores</li>
                      <li>👨‍💻 <strong>Desarrollo Principal:</strong> Programación del núcleo del videojuego</li>
                      <li>📋 <strong>Gestión de Proyecto:</strong> Planificación de sprints y seguimiento de tareas</li>
                      <li>🎮 <strong>Gameplay:</strong> Implementación de mecánicas de escalada y supervivencia</li>
                    </ul>
                  </div>
                  <div className="developer-details">
                    <h3>Logros Destacados</h3>
                    <p>
                      Lideré el desarrollo de las mecánicas centrales del juego, incluyendo el sistema
                      de escalada realista, el manejo de recursos limitados y la implementación de
                      eventos climáticos dinámicos que afectan el gameplay. Como Scrum Master,
                      organicé las reuniones diarias y aseguré que el equipo mantuviera el enfoque
                      en los objetivos del sprint.
                    </p>
                    <div className="skills">
                      <span className="skill-tag">Godot</span>

                      <span className="skill-tag">Scrum</span>
                      <span className="skill-tag">Game Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="developer-card">
              <h2>Adiel Noel Pabón Nina (Game Artist & Designer)</h2>
              <div className="developer-content">
                <div className="developer-info">
                  <h3>Contribuciones al Proyecto</h3>
                  <ul>
                    <li>🎨 <strong>Diseño Artístico del Juego:</strong> Creación del estilo visual general del proyecto</li>
                    <li>👤 <strong>Diseño de Personajes:</strong> Desarrollo visual del personaje principal y del antagonista (el diablo)</li>
                    <li>🖼️ <strong>Creación de Assets:</strong> Diseño de elementos gráficos, escenarios y objetos del juego</li>
                    <li>💡 <strong>Dirección Creativa:</strong> Definición de la atmósfera, estética y narrativa visual</li>
                    <li>🎮 <strong>Coordinación con Gameplay:</strong> Adaptación de los diseños para que encajen con las mecánicas del juego</li>
                  </ul>
                </div>

                <div className="developer-details">
                  <h3>Logros Destacados</h3>
                  <p>
                    Preparé el diseño visual completo del videojuego, asegurando coherencia artística entre los
                    personajes, escenarios y assets. Creé desde cero al personaje principal y al antagonista en 
                    la plataforma Piskel, definiendo sus estilos, poses y personalidad visual. Además, desarrollé
                    los assets clave que forman el mundo del juego, aportando una dirección estética sólida que 
                    guía la experiencia del jugador.
                  </p>

                  <div className="skills">
                    <span className="skill-tag">Game Art</span>
                    <span className="skill-tag">Character Design</span>
                    <span className="skill-tag">Pixel Art / 2D Art</span>
                    <span className="skill-tag">Creatividad</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Barra lateral a la derecha (con detalles del juego y requisitos) */}
          <div className="right-sidebar">
            <div className="details-box">
              <h3>Detalles del juego</h3>
              <ul>
                <li><strong>Género:</strong> Aventura / Supervivencia</li>
                <li><strong>Plataforma:</strong> PC / Mac</li>
                <li><strong>Desarrollador:</strong> El Diablo Studios</li>
                <li><strong>Fecha de lanzamiento:</strong> 2025</li>
              </ul>
            </div>

            <div className="requirements-box">
              <h3>Requisitos del sistema</h3>
              <ul>
                <li><strong>OS:</strong> Windows 10 o macOS</li>
                <li><strong>Procesador:</strong> Intel i5 o superior</li>
                <li><strong>Memoria:</strong> 8 GB de RAM</li>
                <li><strong>Gráficos:</strong> Nvidia GTX 1060 o superior</li>
                <li><strong>Almacenamiento:</strong> 10 GB de espacio disponible</li>
              </ul>
            </div>

            <button className="download-btn">Descargar para Windows</button>
            <button className="download-btn">Descargar para Mac</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;