//--------------------------------------------------
// TEXTURAS
const loader = new THREE.TextureLoader();
const texturePajaro = loader.load("pajaro.png");
const textureMarrano = loader.load("Marrano.jpg");
const textureMadera = loader.load("Madera.png");
const texturePiso = loader.load("piso.jpg");


//--------------------------------------------------
// FONDO
const loaderSky = new THREE.TextureLoader();
scene.background = loaderSky.load("fondo.png");