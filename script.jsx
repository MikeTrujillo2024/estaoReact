function App() {
  const [size, setSize] = React.useState(0);

  function handleChange(e) {
    setSize(e.target.value);
  }
  return (
    <>
      <Slider handlechange={handleChange} size={size}/>
     <Bubbles size={size} />
    </>
  );
}

function Slider(props) {
  return (
    <div id="slider-container">
      <input type="range" min="0" max="100" value={props.size} onChange={props.handlechange} />
      <div className="counter">{props.size}</div>
    </div>
  );
}


// ageregamos la funcion buuble
function Bubbles(props){
  // la forma mas facil de renderizar RandomBubble 20 veces seguidas
  return Array.from(Array(20),(_,i)=>(
     <RandomBubble key={i} size={props.size}/>
    
  ))
}

function RandomBubble(props) {
  // Utiliza el estado para almacenar los parámetros iniciales en el primer renderizado
  const [initialStyle] = React.useState({
    top: getRandomInt(0, document.body.offsetHeight),
    left: getRandomInt(0, document.body.offsetWidth),
    backgroundColor: `#${getRandomInt(0, (256 ** 3) - 1).toString(16)}`,
  });
  const [initialScale] = React.useState(getRandomInt(1, 10) / 20);

  return (
    <div className="bubble" style={{
      ...initialStyle,
      // Multiplica la escala inicial por el valor de props.size, o por 0, si no se especifica props.size
      transform: `scale(${initialScale * (props.size || 0)})`,
    }} />
  );
}

// Devuelve un número aleatorio dentro de un rango especificado
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

ReactDOM.render((
  <App />
), document.querySelector('#root'));
