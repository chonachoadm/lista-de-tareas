
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
        .then((registro) => {
            console.log('se registro el worker', registro);
        });
};


const $formulario = document.getElementById('formulario');
const $botonEnviar = document.getElementById('botonEnviar');
const $selectMaterias = document.getElementById('selectMaterias');
const $cajaInput = document.getElementById('cajaInput');
let $mensajeError = document.createElement('small');


$formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let $inputTarea = document.getElementById('inputTarea');

    if ($inputTarea.value.trim() !== '') {
        $mensajeError.textContent = '';

        agregarTarea($inputTarea.value);

    } else {
        $mensajeError.textContent = 'Este campo es obligatorio';
        $cajaInput.append($mensajeError);
        $mensajeError.classList.add('error');
    };
    $inputTarea.value = '';
});


$selectMaterias.addEventListener('change', () => {
    cambiarMateria();
});

function agregarTarea($inputTarea) {
    let $elementoLista = document.getElementById($selectMaterias.value);
    const $cajaTarea = document.createElement('div');
    $elementoLista.append($cajaTarea);
    $cajaTarea.classList.add('cajaTarea');

    const $tarea = document.createElement('p');
    $cajaTarea.append($tarea);
    $tarea.textContent = $inputTarea;

    const $cajaCheck = document.createElement('div');
    $cajaTarea.append($cajaCheck);
    $cajaCheck.classList.add('cajaCheck');

    const $check = document.createElement('input');
    $check.type = 'checkbox';
    $check.id = 'checkbox';
    $cajaCheck.append($check);
    $check.addEventListener('change', () => {
        if ($check.checked === true) {
            $tarea.classList.add('tareaCheck');
            $botonCerrar.classList.add('boton-cerrar-activo');
        } else {
            $tarea.classList.remove('tareaCheck');
            $botonCerrar.classList.remove('boton-cerrar-activo');
        }
    });

    const $cajaCerrar = document.createElement('div');
    $cajaCheck.after($cajaCerrar);
    $cajaCerrar.classList.add('caja-cerrar');

    const $botonCerrar = document.createElement('button');
    $botonCerrar.textContent = 'X';
    $cajaCerrar.append($botonCerrar);
    $botonCerrar.classList.add('boton-cerrar');

    $botonCerrar.addEventListener('click', () => {
        if ($check.checked) {
            $cajaTarea.remove()
        }
    })
};

function cambiarMateria() {
    let $prog = document.getElementById('0');
    let $pwa = document.getElementById('1');
    let $adm = document.getElementById('2');
    let $pet = document.getElementById('3');
    let $en = document.getElementById('4');
    let $so = document.getElementById('5');
    let materias = [
        $prog,
        $pwa,
        $adm,
        $pet,
        $en,
        $so
    ];

    let $materia = document.getElementById($selectMaterias.value);

    for (const materia of materias) {
        if ($materia.id === materia.id) {
            materia.classList.add('bloque-materia-activo');
            materia.classList.remove('bloque-materia');
            
        } else{
            materia.classList.add('bloque-materia');
            materia.classList.remove('bloque-materia-activo');
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    cambiarMateria();
});
