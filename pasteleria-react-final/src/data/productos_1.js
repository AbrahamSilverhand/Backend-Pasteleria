// IMPORTS
import brownie from "../assets/brownie.png";
import cheesecake from "../assets/cheesecake.png";
import empanada from "../assets/empanada.png";
import galletas from "../assets/galletas.png";
import mousseChocolate from "../assets/mousse-chocolate.png";
import pan from "../assets/pan.png";
import tartaSantiago from "../assets/tarta-santiago.png";
import tiramisuClasico from "../assets/tiramisu-clasico.png";
import tortaBoda from "../assets/torta-boda.png";
import tortaChocolate from "../assets/torta-chocolate.png";
import tortaCircularManjar from "../assets/torta-circular-manjar.png";
import tortaCircularVainilla from "../assets/torta-circular-vainilla.png";
import tortaCuadradaChocolate from "../assets/torta-cuadrada-chocolate.png";
import tortaCuadradaFrutas from "../assets/torta-cuadrada-frutas.png";
import tortaCumpleanos from "../assets/torta-cumpleaños.png";
import tortaSinAzucarNaranja from "../assets/torta-sinazucar-naranja.png";

// ARRAY DE PRODUCTOS
export const productos = [
  { id: 1, nombre: "Brownie", tipo: "dulce", precio: 2990, descripcion: "Brownie casero de chocolate.", imagen: brownie },
  { id: 2, nombre: "Cheesecake", tipo: "torta", precio: 12990, descripcion: "Cheesecake cremoso artesanal.", imagen: cheesecake },
  { id: 3, nombre: "Empanada", tipo: "salado", precio: 1990, descripcion: "Empanada tradicional recién horneada.", imagen: empanada },
  { id: 4, nombre: "Galletas", tipo: "dulce", precio: 2990, descripcion: "Galletas caseras surtidas.", imagen: galletas },
  { id: 5, nombre: "Mousse de Chocolate", tipo: "postre", precio: 4990, descripcion: "Postre ligero de mousse de chocolate.", imagen: mousseChocolate },
  { id: 6, nombre: "Pan Artesanal", tipo: "pan", precio: 2590, descripcion: "Pan casero recién horneado.", imagen: pan },
  { id: 7, nombre: "Tarta Santiago", tipo: "tarta", precio: 10990, descripcion: "Tradicional tarta gallega de almendra.", imagen: tartaSantiago },
  { id: 8, nombre: "Tiramisú Clásico", tipo: "postre", precio: 9990, descripcion: "Tiramisú italiano original.", imagen: tiramisuClasico },
  { id: 9, nombre: "Torta de Boda", tipo: "torta", precio: 45990, descripcion: "Torta elegante especial para bodas.", imagen: tortaBoda },
  { id: 10, nombre: "Torta de Chocolate", tipo: "torta", precio: 15990, descripcion: "Torta casera de chocolate.", imagen: tortaChocolate },
  { id: 11, nombre: "Torta Circular de Manjar", tipo: "torta", precio: 16990, descripcion: "Torta cubierta y rellena de manjar.", imagen: tortaCircularManjar },
  { id: 12, nombre: "Torta Circular de Vainilla", tipo: "torta", precio: 16990, descripcion: "Torta clásica de vainilla suave.", imagen: tortaCircularVainilla },
  { id: 13, nombre: "Torta Cuadrada Chocolate", tipo: "torta", precio: 17990, descripcion: "Torta cuadrada rellena con chocolate.", imagen: tortaCuadradaChocolate },
  { id: 14, nombre: "Torta Cuadrada Frutas", tipo: "torta", precio: 18990, descripcion: "Torta fresca decorada con frutas.", imagen: tortaCuadradaFrutas },
  { id: 15, nombre: "Torta de Cumpleaños", tipo: "torta", precio: 19990, descripcion: "Torta especial de cumpleaños personalizada.", imagen: tortaCumpleanos },
  { id: 16, nombre: "Torta Sin Azúcar Naranja", tipo: "torta", precio: 12990, descripcion: "Torta de naranja apta para diabéticos.", imagen: tortaSinAzucarNaranja }
];
