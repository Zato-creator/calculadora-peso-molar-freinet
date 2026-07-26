/* ====================================================================
   PROYECTO FERIA DE CIENCIAS - COLEGIO CELESTIN FREINET
   Módulo 3.3: Lógica en JavaScript (El "Cerebro" de la web)
   Descripción: Captura eventos, busca en la tabla periódica y calcula.
==================================================================== */

// 1. BASE DE DATOS: Objeto con los 118 elementos (Símbolo: {nombre, peso})
const tablaPeriodica = {
    // --- Elementos 1 al 20 ---
    'H': { nombre: 'Hidrógeno', peso: 1.008 },
    'He': { nombre: 'Helio', peso: 4.0026 },
    'Li': { nombre: 'Litio', peso: 6.94 },
    'Be': { nombre: 'Berilio', peso: 9.0122 },
    'B': { nombre: 'Boro', peso: 10.81 },
    'C': { nombre: 'Carbono', peso: 12.011 },
    'N': { nombre: 'Nitrógeno', peso: 14.007 },
    'O': { nombre: 'Oxígeno', peso: 15.999 },
    'F': { nombre: 'Flúor', peso: 18.998 },
    'Ne': { nombre: 'Neón', peso: 20.180 },
    'Na': { nombre: 'Sodio', peso: 22.990 },
    'Mg': { nombre: 'Magnesio', peso: 24.305 },
    'Al': { nombre: 'Aluminio', peso: 26.982 },
    'Si': { nombre: 'Silicio', peso: 28.085 },
    'P': { nombre: 'Fósforo', peso: 30.974 },
    'S': { nombre: 'Azufre', peso: 32.06 },
    'Cl': { nombre: 'Cloro', peso: 35.45 },
    'Ar': { nombre: 'Argón', peso: 39.948 },
    'K': { nombre: 'Potasio', peso: 39.098 },
    'Ca': { nombre: 'Calcio', peso: 40.078 },

    // --- Elementos 21 al 40 ---
    'Sc': { nombre: 'Escandio', peso: 44.956 }, 'Ti': { nombre: 'Titanio', peso: 47.867 },
    'V': { nombre: 'Vanadio', peso: 50.942 }, 'Cr': { nombre: 'Cromo', peso: 51.996 },
    'Mn': { nombre: 'Manganeso', peso: 54.938 }, 'Fe': { nombre: 'Hierro', peso: 55.845 },
    'Co': { nombre: 'Cobalto', peso: 58.933 }, 'Ni': { nombre: 'Níquel', peso: 58.693 },
    'Cu': { nombre: 'Cobre', peso: 63.546 }, 'Zn': { nombre: 'Cinc', peso: 65.38 },
    'Ga': { nombre: 'Galio', peso: 69.723 }, 'Ge': { nombre: 'Germanio', peso: 72.630 },
    'As': { nombre: 'Arsénico', peso: 74.922 }, 'Se': { nombre: 'Selenio', peso: 78.971 },
    'Br': { nombre: 'Bromo', peso: 79.904 }, 'Kr': { nombre: 'Kriptón', peso: 83.798 },
    'Rb': { nombre: 'Rubidio', peso: 85.468 }, 'Sr': { nombre: 'Estroncio', peso: 87.62 },
    'Y': { nombre: 'Itrio', peso: 88.906 }, 'Zr': { nombre: 'Circonio', peso: 91.224 },

    // --- Elementos 41 al 60 ---
    'Nb': { nombre: 'Niobio', peso: 92.906 }, 'Mo': { nombre: 'Molibdeno', peso: 95.95 },
    'Tc': { nombre: 'Tecnecio', peso: 98.00 }, 'Ru': { nombre: 'Rutenio', peso: 101.07 },
    'Rh': { nombre: 'Rodio', peso: 102.91 }, 'Pd': { nombre: 'Paladio', peso: 106.42 },
    'Ag': { nombre: 'Plata', peso: 107.87 }, 'Cd': { nombre: 'Cadmio', peso: 112.41 },
    'In': { nombre: 'Indio', peso: 114.82 }, 'Sn': { nombre: 'Estaño', peso: 118.71 },
    'Sb': { nombre: 'Antimonio', peso: 121.76 }, 'Te': { nombre: 'Telurio', peso: 127.60 },
    'I': { nombre: 'Yodo', peso: 126.90 }, 'Xe': { nombre: 'Xenón', peso: 131.29 },
    'Cs': { nombre: 'Cesio', peso: 132.91 }, 'Ba': { nombre: 'Bario', peso: 137.33 },
    'La': { nombre: 'Lántano', peso: 138.91 }, 'Ce': { nombre: 'Cerio', peso: 140.12 },
    'Pr': { nombre: 'Praseodimio', peso: 140.91 }, 'Nd': { nombre: 'Neodimio', peso: 144.24 },

    // --- Elementos 61 al 80 ---
    'Pm': { nombre: 'Prometio', peso: 145.00 }, 'Sm': { nombre: 'Samario', peso: 150.36 },
    'Eu': { nombre: 'Europio', peso: 151.96 }, 'Gd': { nombre: 'Gadolinio', peso: 157.25 },
    'Tb': { nombre: 'Terbio', peso: 158.93 }, 'Dy': { nombre: 'Disprosio', peso: 162.50 },
    'Ho': { nombre: 'Holmio', peso: 164.93 }, 'Er': { nombre: 'Erbio', peso: 167.26 },
    'Tm': { nombre: 'Tulio', peso: 168.93 }, 'Yb': { nombre: 'Iterbio', peso: 173.05 },
    'Lu': { nombre: 'Lutecio', peso: 174.97 }, 'Hf': { nombre: 'Hafnio', peso: 178.49 },
    'Ta': { nombre: 'Tantalio', peso: 180.95 }, 'W': { nombre: 'Wolframio', peso: 183.84 },
    'Re': { nombre: 'Renio', peso: 186.21 }, 'Os': { nombre: 'Osmio', peso: 190.23 },
    'Ir': { nombre: 'Iridio', peso: 192.22 }, 'Pt': { nombre: 'Platino', peso: 195.08 },
    'Au': { nombre: 'Oro', peso: 196.97 }, 'Hg': { nombre: 'Mercurio', peso: 200.59 },

    // --- Elementos 81 al 118 ---
    'Tl': { nombre: 'Talio', peso: 204.38 }, 'Pb': { nombre: 'Plomo', peso: 207.20 },
    'Bi': { nombre: 'Bismuto', peso: 208.98 }, 'Po': { nombre: 'Polonio', peso: 209.00 },
    'At': { nombre: 'Astato', peso: 210.00 }, 'Rn': { nombre: 'Radón', peso: 222.00 },
    'Fr': { nombre: 'Francio', peso: 223.00 }, 'Ra': { nombre: 'Radio', peso: 226.00 },
    'Ac': { nombre: 'Actinio', peso: 227.00 }, 'Th': { nombre: 'Torio', peso: 232.04 },
    'Pa': { nombre: 'Protactinio', peso: 231.04 }, 'U': { nombre: 'Uranio', peso: 238.03 },
    'Np': { nombre: 'Neptunio', peso: 237.00 }, 'Pu': { nombre: 'Plutonio', peso: 244.00 },
    'Am': { nombre: 'Americio', peso: 243.00 }, 'Cm': { nombre: 'Curio', peso: 247.00 },
    'Bk': { nombre: 'Berkelio', peso: 247.00 }, 'Cf': { nombre: 'Californio', peso: 251.00 },
    'Es': { nombre: 'Einstenio', peso: 252.00 }, 'Fm': { nombre: 'Fermio', peso: 257.00 },
    'Md': { nombre: 'Mendelevio', peso: 258.00 }, 'No': { nombre: 'Nobelio', peso: 259.00 },
    'Lr': { nombre: 'Laurencio', peso: 266.00 }, 'Rf': { nombre: 'Rutherfordio', peso: 267.00 },
    'Db': { nombre: 'Dubnio', peso: 268.00 }, 'Sg': { nombre: 'Seaborgio', peso: 269.00 },
    'Bh': { nombre: 'Bohrio', peso: 270.00 }, 'Hs': { nombre: 'Hassio', peso: 277.00 },
    'Mt': { nombre: 'Meitnerio', peso: 278.00 }, 'Ds': { nombre: 'Darmstadtio', peso: 281.00 },
    'Rg': { nombre: 'Roentgenio', peso: 282.00 }, 'Cn': { nombre: 'Copernicio', peso: 285.00 },
    'Nh': { nombre: 'Nihonio', peso: 286.00 }, 'Fl': { nombre: 'Flerovio', peso: 289.00 },
    'Mc': { nombre: 'Moscovio', peso: 290.00 }, 'Lv': { nombre: 'Livermorio', peso: 293.00 },
    'Ts': { nombre: 'Teneso', peso: 294.00 }, 'Og': { nombre: 'Oganesón', peso: 294.00 }
};

// 2. CONECTAR JS CON EL HTML (Manejo del DOM)
const inputSimbolo = document.getElementById('simbolo');
const inputCantidad = document.getElementById('cantidad');
const btnAgregar = document.getElementById('btnAgregar');
const listaElementos = document.getElementById('listaElementos');
const displayPesoTotal = document.getElementById('pesoTotal');
const btnReiniciar = document.getElementById('btnReiniciar');

// Variable global para guardar el peso acumulado
let masaMolarTotal = 0.0;

// 3. FUNCIÓN PRINCIPAL: Agregar elemento al cálculo
function agregarElemento() {
    // Leer lo que el usuario escribió (quitamos espacios y capitalizamos la primera letra)
    let sim = inputSimbolo.value.trim();
    if(sim.length === 0) return; // Si está vacío, no hace nada
    
    // Formatear correctamente (ej: "na" -> "Na")
    sim = sim.charAt(0).toUpperCase() + sim.slice(1).toLowerCase();
    
    // Leer la cantidad (convertida a número entero)
    let cant = parseInt(inputCantidad.value);

    // Validar si el elemento existe en nuestro objeto 'tablaPeriodica'
    if (tablaPeriodica[sim]) {
        if (cant > 0) {
            let datos = tablaPeriodica[sim];
            let subtotal = datos.peso * cant;
            
            // Sumar al total
            masaMolarTotal += subtotal;

            // Crear un nuevo elemento de lista (<li>) para mostrarlo en el historial
            let nuevoItem = document.createElement('li');
            nuevoItem.innerHTML = `<strong>${datos.nombre} (${sim})</strong>: ${cant} átomo(s) × ${datos.peso} = <strong>${subtotal.toFixed(3)} g/mol</strong>`;
            
            // Añadirlo a la pantalla
            listaElementos.appendChild(nuevoItem);

            // Actualizar el número gigante del total
            displayPesoTotal.textContent = masaMolarTotal.toFixed(3);

            // Limpiar las cajas para el siguiente elemento
            inputSimbolo.value = '';
            inputCantidad.value = 1;
            inputSimbolo.focus(); // Regresa el cursor a la caja de texto
        } else {
            alert("⚠️ La cantidad de átomos debe ser un número mayor a 0.");
        }
    } else {
        alert(`❌ Error: El símbolo '${sim}' no existe en la tabla periódica.`);
    }
}

// 4. FUNCIÓN PARA REINICIAR LA CALCULADORA
function reiniciarCalculadora() {
    masaMolarTotal = 0.0;
    displayPesoTotal.textContent = "0.000";
    listaElementos.innerHTML = ""; // Borra todo el historial
    inputSimbolo.value = '';
    inputCantidad.value = 1;
}

// 5. EVENTOS: "Escuchadores" que detonan las funciones cuando se hace clic
btnAgregar.addEventListener('click', agregarElemento);
btnReiniciar.addEventListener('click', reiniciarCalculadora);

// Truco extra: Permitir agregar presionando la tecla "Enter"
inputSimbolo.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarElemento();
    }
});
inputCantidad.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarElemento();
    }
});