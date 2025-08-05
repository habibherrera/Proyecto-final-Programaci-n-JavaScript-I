import { Ingreso } from './Ingreso.js';
import { Egreso } from './Egreso.js';


let ingresos = [
  new Ingreso('Salario', 2200),
  new Ingreso('Venta Coche', 1500)
];

let egresos = [
  new Egreso('Renta departamento', 900),
  new Egreso('Ropa', 400)
];


const totalIngresos = () => ingresos.reduce((acc, ing) => acc + ing.valor, 0);
const totalEgresos = () => egresos.reduce((acc, eg) => acc + eg.valor, 0);


const formatoMoneda = valor => valor.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
const formatoPorcentaje = valor => valor.toLocaleString('es-MX', { style: 'percent', minimumFractionDigits: 2 });


const cargarCabecero = () => {
  const presupuesto = totalIngresos() - totalEgresos();
  const porcentajeEgreso = totalIngresos() === 0 ? 0 : totalEgresos() / totalIngresos();

  document.getElementById('presupuesto').innerHTML = formatoMoneda(presupuesto);
  document.getElementById('ingresos').innerHTML = formatoMoneda(totalIngresos());
  document.getElementById('egresos').innerHTML = formatoMoneda(totalEgresos());
  document.getElementById('porcentaje').innerHTML = formatoPorcentaje(porcentajeEgreso);
};


const crearIngresoHTML = ingreso => `
  <div class="elemento limpiarEstilos">
    <div class="elemento_descripcion">${ingreso.descripcion}</div>
    <div class="derecha limpiarEstilos">
      <div class="elemento_valor">+ ${formatoMoneda(ingreso.valor)}</div>
      <div class="elemento_eliminar">
        <button class="elemento_eliminar_btn" onclick="eliminarIngreso(${ingreso.id})">
          <ion-icon name="close-circle-outline"></ion-icon>
        </button>
      </div>
    </div>
  </div>
`;


const crearEgresoHTML = egreso => {
  const porcentaje = totalIngresos() === 0 ? 0 : egreso.valor / totalIngresos();
  return `
    <div class="elemento limpiarEstilos">
      <div class="elemento_descripcion">${egreso.descripcion}</div>
      <div class="derecha limpiarEstilos">
        <div class="elemento_valor">- ${formatoMoneda(egreso.valor)}</div>
        <div class="elemento_porcentaje">${formatoPorcentaje(porcentaje)}</div>
        <div class="elemento_eliminar">
          <button class="elemento_eliminar_btn" onclick="eliminarEgreso(${egreso.id})">
            <ion-icon name="close-circle-outline"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `;
};


const cargarIngresos = () => {
  let ingresosHTML = '';
  for (const ingreso of ingresos) {
    ingresosHTML += crearIngresoHTML(ingreso);
  }
  document.getElementById('lista-ingresos').innerHTML = ingresosHTML;
};


const cargarEgresos = () => {
  let egresosHTML = '';
  for (const egreso of egresos) {
    egresosHTML += crearEgresoHTML(egreso);
  }
  document.getElementById('lista-egresos').innerHTML = egresosHTML;
};


window.eliminarIngreso = id => {
  const indiceEliminar = ingresos.findIndex(ingreso => ingreso.id === id);
  if (indiceEliminar !== -1) {
    ingresos.splice(indiceEliminar, 1);
    recargarApp();
  }
};


window.eliminarEgreso = id => {
  const indiceEliminar = egresos.findIndex(egreso => egreso.id === id);
  if (indiceEliminar !== -1) {
    egresos.splice(indiceEliminar, 1);
    recargarApp();
  }
};


window.agregarDato = () => {
  const forma = document.getElementById('forma');
  const tipo = forma.querySelector('#tipo').value;
  const descripcion = forma.querySelector('#descripcion').value.trim();
  const valor = parseFloat(forma.querySelector('.agregar_valor').value);

  if (descripcion !== '' && !isNaN(valor) && valor > 0) {
    if (tipo === 'ingreso') {
      ingresos.push(new Ingreso(descripcion, valor));
    } else if (tipo === 'egreso') {
      egresos.push(new Egreso(descripcion, valor));
    }
    forma.querySelector('#descripcion').value = '';
    forma.querySelector('.agregar_valor').value = '';
    recargarApp();
  }
};

const recargarApp = () => {
  cargarCabecero();
  cargarIngresos();
  cargarEgresos();
};

window.cargarApp = () => {
  recargarApp();
};
