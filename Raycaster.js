import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";


// Escena
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// Camara
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 4, 16);

// Renderizado
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


// Jugador
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xB30900 });
const cube = new THREE.Mesh(geometry, material);
cube.position.x = -22;
cube.position.y = 2;
cube.position.z = 0;
scene.add(cube);


// Plataforma 1
const geometry1 = new THREE.BoxGeometry(8, 1, 5);
const material1 = new THREE.MeshBasicMaterial({ color: 0x036609 });
const cube1 = new THREE.Mesh(geometry1, material1);
cube1.position.x = -23;
cube1.position.y = -3;
cube1.position.z = 0;
scene.add(cube1);

// Plataforma 2
const geometry2 = new THREE.BoxGeometry(10, 1, 5);
const material2 = new THREE.MeshBasicMaterial({ color: 0x036609 });
const cube2 = new THREE.Mesh(geometry2, material2);
cube2.position.x = -12;
cube2.position.y = -3;
cube2.position.z = 0;
scene.add(cube2);

// Plataforma 3
const geometry3 = new THREE.BoxGeometry(8, 1, 10);
const material3 = new THREE.MeshBasicMaterial({ color: 0x036609 });
const cube3 = new THREE.Mesh(geometry3, material3);
cube3.position.x = 0;
cube3.position.y = -0.1;
cube3.position.z = 0;
scene.add(cube3);

// Plataforma 4
const geometry4 = new THREE.BoxGeometry(8, 1, 5);
const material4 = new THREE.MeshBasicMaterial({ color: 0x036609 });
const cube4 = new THREE.Mesh(geometry4, material4);
cube4.position.x = 10;
cube4.position.y = -4;
cube4.position.z = 0;
scene.add(cube4);

// Plataforma 5
const geometry5 = new THREE.BoxGeometry(8, 1, 5);
const material5 = new THREE.MeshBasicMaterial({ color: 0x036609 });
const cube5 = new THREE.Mesh(geometry5, material5);
cube5.position.x = 18;
cube5.position.y = -1;
cube5.position.z = 0;
scene.add(cube5);

// Plataformas
const pisos = [cube1, cube2, cube3, cube4, cube5];


function crearPiso(ancho, alto, fondo, x, y, z = 0) {
    const forma = new THREE.BoxGeometry(ancho, alto, fondo);
    const material = new THREE.MeshBasicMaterial({ color: 0x036609 });
    const piso = new THREE.Mesh(forma, material);
    piso.position.set(x, y, z);
    scene.add(piso);
    pisos.push(piso);
}

crearPiso(8, 1, 5, 23, -3, 0);
crearPiso(10, 1, 5, 12, -3, 0);
crearPiso(8, 1, 10, 0, -0.1, 0);
crearPiso(8, 1, 5, 10, -4, 0);
crearPiso(8, 1, 5, 18, -1, 0);

//lista de plataformas para el raycaster
//const pisos = [cube1, cube2, cube3, cube4, cube5];

//fisicas
const velocidad = new THREE.Vector3(0, 0, 0);
const gravedad = -0.02;
const rapidez = 0.18;
const salto = 0.35;

let enPiso = false;


//Raycaster
const raycaster = new THREE.Raycaster();
const abajo = new THREE.Vector3(0, -1, 0);

const teclas = {
    izquierda: false,
    derecha: false
};


document.addEventListener("keydown", function (event) {

    if (event.code === "KeyR") {
        reiniciarJuego();
    }

    if (event.code === "KeyA") {
        teclas.izquierda = true;
    }

    if (event.code === "KeyD") {
        teclas.derecha = true;
    }

    if ((event.code === "Space" || event.code === "KeyW") && enPiso) {
        velocidad.y = salto;
        enPiso = false;
    }

});

document.addEventListener("keyup", function (event) {
    if (event.code === "KeyA") {
        teclas.izquierda = false;
    }

    if (event.code === "KeyD") {
        teclas.derecha = false;
    }
});

function reiniciarJuego() {
    // posición inicial del jugador
    cube.position.set(-22, 2, 0);

    // resetear velocidad
    velocidad.set(0, 0, 0);

    // estado
    enPiso = false;
}

function animate() {

    requestAnimationFrame(animate);

    velocidad.x = 0;

    if (teclas.izquierda) {
        velocidad.x = -rapidez;
    }

    if (teclas.derecha) {
        velocidad.x = rapidez;
    }

    //gravedad
    velocidad.y += gravedad;

    //movimiento vertical
    cube.position.y += velocidad.y;

    //Raycast hacia abajo 
    const origen = new THREE.Vector3(
        cube.position.x,
        cube.position.y,
        cube.position.z
    );

    //raycaster.set(origen, direccion);

    raycaster.set(origen, abajo);
    const intersects = raycaster.intersectObjects(pisos);

    enPiso = false;
    const distanciaPiso = 0.7;

    if (intersects.length > 0) {
        const golpe = intersects[0];

        if (golpe.distance <= distanciaPiso && velocidad.y <= 0) {
            const piso = golpe.object;
            const parteSuperior = piso.position.y + 0.5;
            cube.position.y = parteSuperior + 0.5;
            velocidad.y = 0;
            enPiso = true;
        }
    }

    cube.position.x += velocidad.x;

    // Camara sigue al jugador
    camera.position.x = cube.position.x;
    camera.position.y = cube.position.y + 4;
    camera.position.z = 16;
    camera.lookAt(cube.position.x, cube.position.y, cube.position.z);

    // Ajuste de pantalla 

    window.addEventListener("resize", function () {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight);
    });

    renderer.render(scene, camera);


}
animate();

