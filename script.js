import { deportesDB, aspectosToCategorias } from "./DB.js";

// Control de límite de checkboxes
const aspectosCheckboxes = document.querySelectorAll('input[name="aspectos"]');
const limitAlert = document.getElementById('limitAlert');
let selectedAspectos = [];

aspectosCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function () {
        if (this.checked) {
            selectedAspectos.push(this);
            if (selectedAspectos.length > 2) {
                selectedAspectos[0].checked = false;
                selectedAspectos.shift();
                limitAlert.style.display = 'block';
                setTimeout(() => {
                    limitAlert.style.display = 'none';
                }, 3000);
            }
        } else {
            selectedAspectos = selectedAspectos.filter(cb => cb !== this);
        }
    });
});

// Función para obtener deportes recomendados
function obtenerDeportesRecomendados(aspectosSeleccionados, horarioSeleccionado) {
    let categoriasRequeridas = [];

    aspectosSeleccionados.forEach(aspecto => {
        if (aspectosToCategorias[aspecto]) {
            categoriasRequeridas.push(...aspectosToCategorias[aspecto]);
        }
    });

    let deportesCompatibles = [];

    for (let deporte in deportesDB) {
        let deporteInfo = deportesDB[deporte];

        let tieneCategoria = categoriasRequeridas.some(categoria =>
            deporteInfo.categorias.includes(categoria)
        );

        let tieneHorario = deporteInfo.horarios.some(horario =>
            horario.turno === horarioSeleccionado
        );

        if (tieneCategoria && tieneHorario) {
            let horarioCompatible = deporteInfo.horarios.find(h => h.turno === horarioSeleccionado);
            deportesCompatibles.push({
                nombre: deporte,
                horario: horarioCompatible
            });
        }
    }

    deportesCompatibles.sort(() => Math.random() - 0.5);
    return deportesCompatibles.slice(0, 3);
}

// Función para generar las recomendaciones
function generarRecomendaciones(nombreEstudiante, aspectos, horario, deportes, correo, temas) {
    let aspectosTexto = aspectos.join(' / ');
    let temasTexto = temas.length > 0 ? temas.join(' / ') : 'Correo';

    let html = `
                <div class="recommendation-card">
                    <p>Hola, tenemos actividades de Bienestar pensadas justo para ti:</p>
                    
                    <ul>
                        <li><strong>Te interesa:</strong> ${aspectosTexto}</li>
                        <li><strong>Tienes tiempo en:</strong> ${horario}</li>
                    </ul>
                    
                    <p><strong>Por eso te recomendamos:</strong></p>
                    
                    <p>`;

    deportes.forEach((deporte) => {
        html += `<strong>${deporte.nombre}</strong><br>`;
        html += `&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${deporte.horario.dia} - ${deporte.horario.hora}<br><br>`;
    });

    html += `
                    </p>
                    
                    <p>Toda la info llegará por <strong>${temasTexto}</strong>.</p>
                    
                    <p><strong>¡Es tu momento de aprovechar lo que la UAO tiene para ti!</strong></p>
                </div>
            `;

    return html;
}

// Manejo del envío del formulario
document.getElementById('mainForm').addEventListener('submit', function (e) {
    e.preventDefault();

    if (!document.getElementById('autorizacion').checked) {
        alert('Debes autorizar el tratamiento de tus datos personales para continuar.');
        return;
    }

    const nombreEstudiante = document.getElementById('nombreEstudiante').value;
    const codigoEstudiante = document.getElementById('codigoEstudiante').value;
    const correoEstudiante = document.getElementById('correoEstudiante').value;

    const aspectosSeleccionados = Array.from(document.querySelectorAll('input[name="aspectos"]:checked'))
        .map(cb => cb.value);

    if (aspectosSeleccionados.length === 0) {
        alert('Debes seleccionar al menos un aspecto de mejora.');
        return;
    }

    const horarioSeleccionado = document.querySelector('input[name="horario"]:checked');

    if (!horarioSeleccionado) {
        alert('Debes seleccionar un horario disponible.');
        return;
    }

    const temasSeleccionados = Array.from(document.querySelectorAll('input[name="temas"]:checked'))
        .map(cb => cb.value);

    const deportesRecomendados = obtenerDeportesRecomendados(aspectosSeleccionados, horarioSeleccionado.value);

    if (deportesRecomendados.length === 0) {
        alert('Lo sentimos, no encontramos deportes que coincidan exactamente con tus preferencias. Por favor, intenta con otras opciones o contacta a Bienestar Universitario para más información.');
        return;
    }

    const recommendationsContent = generarRecomendaciones(
        nombreEstudiante,
        aspectosSeleccionados,
        horarioSeleccionado.value,
        deportesRecomendados,
        correoEstudiante,
        temasSeleccionados
    );

    document.getElementById('recommendationsContent').innerHTML = recommendationsContent;
    document.getElementById('recommendationsSection').style.display = 'block';
    document.getElementById('recommendationsTitle').style.display = 'block';


    document.getElementById('recommendationsSection').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    alert('¡Formulario enviado exitosamente! Revisa tus recomendaciones personalizadas a continuación.');
});
