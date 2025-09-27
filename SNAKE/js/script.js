// ==== VARIABLES DEL JUEGO ====

// Obtenemos el <canvas> desde el HTML
const canvas = document.getElementById("canvas");
// El contexto es como el "lápiz" que dibuja dentro del canvas
const ctx = canvas.getContext("2d");

// Cada cuadrito del juego mide 20 píxeles
const box = 20;

// La serpiente se guarda como un arreglo de bloques (cada bloque tiene x, y)
let snake;

// La comida es un bloque que aparece en una posición aleatoria
let food;

// Dirección actual de la serpiente (inicia sin moverse)
let direction;

// El puntaje del jugador
let score;

// Guardamos aquí el intervalo del juego (setInterval)
let game;

// Color de la serpiente (por defecto verde)
let snakeColor = "lime";


// ==== FUNCIONES ====

// Inicia o reinicia el juego
function startGame() {
  // Ocultamos el menú (pantalla inicial o de game over)
  document.getElementById("menu").style.display = "none";

  // Reiniciamos variables
  snake = [{ x: 200, y: 200 }]; // la serpiente empieza en esta posición
  food = getRandomFood();       // generamos la primera comida
  direction = null;             // aún no se mueve
  score = 0;                    // reiniciamos el puntaje

  // Mostramos el puntaje en pantalla
  document.querySelector(".score").textContent = score;

  // Iniciamos el bucle del juego (dibuja cada 100 milisegundos)
  clearInterval(game);          // por si había uno viejo, lo borramos
  game = setInterval(draw, 100);
}


// Dibuja todo el juego (se ejecuta varias veces por segundo)
function draw() {
  //Dibujar el fondo
  ctx.fillStyle = "#13171D";                    // color negro azulado
  ctx.fillRect(0, 0, canvas.width, canvas.height); // llenamos todo el canvas

  //Dibujar la comida
  ctx.fillStyle = "red";                         // color rojo
  ctx.fillRect(food.x, food.y, box, box);        // dibujamos un cuadrado rojo

  //Dibujar la serpiente
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = snakeColor;                           // color de la serpiente
    ctx.fillRect(snake[i].x, snake[i].y, box, box);       // cada bloque es un cuadrado
    ctx.strokeStyle = "black";                            // borde negro
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  // 4. Guardamos la posición de la cabeza actual
  let headX = snake[0].x;
  let headY = snake[0].y;

  //Movemos la cabeza según la dirección
  if (direction === "LEFT") headX -= box;   // izquierda
  if (direction === "RIGHT") headX += box;  // derecha
  if (direction === "UP") headY -= box;     // arriba
  if (direction === "DOWN") headY += box;   // abajo

  // Revisamos si se comió la comida
  if (headX === food.x && headY === food.y) {
    score++;  // aumento de puntaje
    document.querySelector(".score").textContent = score; //se actualiza en pantalla
    food = getRandomFood(); //genera nueva comida
    // NOTA: no hacemos snake.pop() porque crece
  } else {
    snake.pop(); // si no comió, quitamos la última parte de la cola
  }

  // Creamos la nueva cabeza
  let newHead = { x: headX, y: headY };

  //Colisiones
  if (
    headX < 0 || headY < 0 ||                          // se sale por arriba o izquierda
    headX >= canvas.width || headY >= canvas.height || // se sale por derecha o abajo
    collide(newHead, snake)                            // choca con su cuerpo
  ) {
    clearInterval(game); // detiene el juego
    showGameOver();      // se muestra el menú de "Game Over"
    return;              // salimos de la función
  }

  // se Agrega la nueva cabeza al inicio del arreglo
  snake.unshift(newHead);
}


// Revisa si la cabeza choca con el cuerpo
function collide(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true; // colisión 
    }
  }
  return false; // no hay choque
}


// Genera comida en una posición aleatoria dentro del canvas
function getRandomFood() {
  let cols = Math.floor(canvas.width / box); // cuántas columnas entran
  let rows = Math.floor(canvas.height / box); // cuántas filas entran
  return {
    x: Math.floor(Math.random() * cols) * box, // posición aleatoria en X
    y: Math.floor(Math.random() * rows) * box  // posición aleatoria en Y
  };
}


// Muestra el menú de Game Over
function showGameOver() {
  const menu = document.getElementById("menu");
  menu.style.display = "flex"; //se muestra el menú otra vez
  menu.querySelector("h2").textContent = "  GAME OVER"; // se cambia el título
  menu.querySelector("#playBtn").textContent = "REINTENTAR :<"; // botón para reiniciar
}


// ==== EVENTOS ====

// Detecta cuando presionamos teclas de flechas
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

// Detecta cuando se elije un personaje es decir el color de la serpiente
document.querySelectorAll(".character").forEach(c => {
  c.addEventListener("click", () => {
    // se quita la selección de todos
    document.querySelectorAll(".character").forEach(ch => ch.classList.remove("selected"));
    // se marca el que deseemos
    c.classList.add("selected");
    // se guarda el color del personaje
    snakeColor = c.dataset.color;
  });
});

// Detecta cuando presionamos el botón de jugar o reintentar
document.getElementById("playBtn").addEventListener("click", startGame);
