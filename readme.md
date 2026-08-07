Levantando el estado
1.-Hemos creado un componente controlado aquí, un slider. Un componente controlado es aquel en el que el valor del elemento está controlado por el estado. Tu tarea es levantar este estado en la jerarquía moviéndolo a App.

El estado y la función handleChange() deben estar dentro de App.
El componente Slider debe tener las propiedades size y onChange. La primera es responsable del tamaño, mientras que la segunda se encarga de los cambios que se producen.
La función y el estado deben ser pasados al componente Slider a través de estas propiedades.

2.-

Ahora que todo está bien con el estado del slider, aprovechemos el componente randomBubble para alegrar esta aburrida interfaz de usuario y celebrar tu maestría en el levantamiento de estados.

Recuerda que el estado se ha trasladado al componente raíz. Esto significa que ahora puedes utilizar el valor de size dentro de cualquier otro componente. Intenta hacer esto con el componente randomBubble. Lo único que hay que hacer es transmitirlo a través del árbol genealógico de los componentes.