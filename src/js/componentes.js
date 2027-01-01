import '../css/componentes.css';

export const saludar = (nombre = 'sin nombre') => {
    const encabezado = document.createElement('h1');
    encabezado.textContent = `Hola ${nombre}`;
    document.body.append(encabezado);
};
