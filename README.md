**SPANISH**

# Contador Vanilla JavaScript

Proyecto de **contador** desarrollado con **HTML, CSS y JavaScript puro (vanilla JS)**.

---

## Características

- Incrementar y decrementar un contador
- Manejo de **estado** con un objeto JavaScript
- Función `render()` para actualizar la UI
- Botones deshabilitados en los límites:
  - Mínimo: `0`
  - Máximo: `1000`
- Estilos modernos con CSS (Flexbox, sombras, hover y active)
- Código limpio y separado por responsabilidades

---

## Tecnologías usadas

- **HTML5** – estructura del proyecto
- **CSS3** – estilos y layout con Flexbox
- **JavaScript (Vanilla)** – lógica, estado y eventos

---

## Funcionamiento

1. El estado del contador se guarda en un objeto:

```js
const state = {
    count: 0
};
```

2. La función `render()` se encarga de:
   - Mostrar el valor actual del contador
   - Deshabilitar botones cuando se alcanzan los límites

```js
function render() {
    counterViewer.textContent = state.count;
    btnDecrement.disabled = state.count <= 0;
    btnIncrement.disabled = state.count >= 1000;
}
```

3. Los botones modifican el estado y luego llaman a `render()`:

```js
btnIncrement.addEventListener('click', () => {
    state.count++;
    render();
});

btnDecrement.addEventListener('click', () => {
    state.count--;
    render();
});
```

---

## Estilos

- Contenedor centrado vertical y horizontalmente
- Sombra suave (`box-shadow`) para efecto de tarjeta
- Botones con estados:
  - Hover
  - Active

---

## 👨‍💻 Autor

Proyecto desarrollado por **Ramon Paulino**.

---

*Código escrito a mano, sin frameworks ni librerías externas.*






**ENGLISH**

# Vanilla JavaScript Counter

Counter project developed with HTML, CSS, and pure JavaScript (vanilla JS).

---

## Features

- Incrementing and decrementing a counter
- State management with a JavaScript object
- `render()` function to update the UI
- Buttons disabled at limits:

- Minimum: `0`

- Maximum: `1000`
- Modern styles with CSS (Flexbox, shadows, hover, and active)
- Clean code separated by responsibilities

---

## Technologies used

- **HTML5** – project structure

**CSS3** – styles and layout with Flexbox

**Vanilla JavaScript** – logic, state, and events

---

## Functionality

1. The counter's state is stored in an object:

```js
const state = {
count: 0
};

```

2. The `render()` function is responsible for:

- Displaying the current counter value

- Disabling buttons when limits are reached

```js
function render() {
counterViewer.textContent = state.count;
btnDecrement.disabled = state.count <= 0;
btnIncrement.disabled = state.count >= 1000;

}
```

3. Buttons modify the state and then call `render()`:

```js
btnIncrement.addEventListener('click', () => {
state.count++;
render();
});

btnDecrement.addEventListener('click', () => {
state.count--;
render();
});

```

---

## Styles

- Vertically and horizontally centered container
- Soft shadow (`box-shadow`) for card effect
- Buttons with states:

- Hover

- Active

---

## 👨‍💻 Author

Project developed by **Ramon Paulino**.

---

*Hand-written code, without frameworks or external libraries.*