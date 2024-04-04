import * as THREE from 'three'
import * as dat from 'dat.gui'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls'
import { sinusoidal, checkerboard, somePattern} from './textures'
import { MTLLoader, OBJLoader} from 'three-obj-mtl-loader'
import { Water } from 'three/examples/jsm/objects/Water2'
import { TextureLoader } from 'three'


require.context('../', true, /\.(html|json|txt|dat)$/i)
require.context('../images/', true, /\.(gif|jpg|png|svg|eot|ttf|woff|woff2)$/i)
require.context('../stylesheets/', true, /\.(css|scss)$/i)

// First: Set up your name
let std_name = "Chance Hardman"
document.querySelector('#std_name').innerHTML = `<strong>${std_name}</strong>`

export function displayTexturedScene(){
    let canvas = document.querySelector('#webgl-scene')
    let scene = new THREE.Scene()
    let renderer = new THREE.WebGLRenderer({canvas})
    let camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientWidth, .1, 1000)

    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setClearColor(0xEEEEEE) // light gray

    let axes = new THREE.AxesHelper(10)
    scene.add(axes)

    // Loading textures
    let texLoader = new THREE.TextureLoader()
    let textures = {
        crate: texLoader.load('./images/crate0.png', function(){
            renderer.render(scene, camera)
        }),
        crate_bump: texLoader.load('./images/crate0_bump.png', function(){
            renderer.render(scene, camera)
        }),
        crate_normal: texLoader.load('./images/crate0_normal.png', function(){
            renderer.render(scene, camera)
        }),
        basketball: texLoader.load('./images/Basketball.png', function(){
            renderer.render(scene, camera)
        }),
        wall: texLoader.load('./images/stone.jpg', function(texture){
            texture.wrapS = THREE.RepeatWrapping
            texture.wrapT = THREE.RepeatWrapping
            texture.repeat.set(4, 1)
            renderer.render(scene, camera)
        }),
        floor: texLoader.load('./images/floor.jpg', function(texture){
            texture.wrapS = THREE.RepeatWrapping
            texture.wrapT = THREE.RepeatWrapping
            texture.repeat.set(8, 5)
            renderer.render(scene, camera)
        }),
        sinusoidal: sinusoidal(256, 256),
        checkerboard: checkerboard(512, 512),
        somePattern: somePattern(128, 128),
        water1: texLoader.load('./images/water_normal_1.jpg', function(){
            renderer.render(scene, camera)
        }),
        water2: texLoader.load('./images/water_normal_2.jpg', function(){
            renderer.render(scene, camera)
        })

    }

    let cameraControls = new OrbitControls(camera, renderer.domElement)
    cameraControls.addEventListener("change", function(){
        renderer.render(scene, camera)
    })

    
    // Adding the floor
    let geometry = new THREE.PlaneGeometry(500, 500)
    let plane = new THREE.Mesh(geometry)
    plane.materialParams = { side: THREE.DoubleSide }
    plane.rotateX(Math.PI / 2)
    plane.name = 'floor'
    plane.receiveShadow = true
    scene.add(plane)
    plane.material = new THREE.MeshStandardMaterial(plane.materialParams)
    plane.material.map = textures[plane.name]



    // Adding a back wall
    geometry = new THREE.BoxGeometry(500, 500, 5)
    let wall = new THREE.Mesh(geometry)
    wall.materialParams = {}
    wall.name = 'wall'
    wall.position.set(0, 250, 250)
    wall.castShadow = true
    scene.add(wall)
    wall.material = new THREE.MeshStandardMaterial(wall.materialParams)
    wall.material.map = textures[wall.name]

    // Adding a left wall
    geometry = new THREE.BoxGeometry(5, 500, 500)
    let leftWall = new THREE.Mesh(geometry)
    leftWall.materialParams = {}
    leftWall.name = 'wall'
    leftWall.position.set(-250, 250, 0)
    leftWall.castShadow = true
    scene.add(leftWall)
    leftWall.material = new THREE.MeshStandardMaterial(wall.materialParams)
    leftWall.material.map = textures[wall.name]

    // Adding a left wall
    geometry = new THREE.BoxGeometry(5, 500, 500)
    let rightWall = new THREE.Mesh(geometry)
    rightWall.materialParams = {}
    rightWall.name = 'wall'
    rightWall.position.set(250, 250, 0)
    rightWall.castShadow = true
    scene.add(rightWall)
    rightWall.material = new THREE.MeshStandardMaterial(wall.materialParams)
    rightWall.material.map = textures[wall.name]

    //Adding basket ball
    geometry = new THREE.SphereGeometry(50, 40, 40)
    let sphere = new THREE.Mesh(geometry)
    sphere.materialParams = {}
    sphere.name = 'basketball'
    sphere.position.set(200, 50, -50)
    sphere.castShadow = true
    scene.add(sphere)
    sphere.material = new THREE.MeshStandardMaterial(sphere.materialParams)
    sphere.material.map = textures[sphere.name]

    // Adding light sources
    let ambientLight = new THREE.AmbientLight(0x333333) // Black
    let directionalLight = new THREE.DirectionalLight(0x777777) // light black
    directionalLight.castShadow = true
    let pointLight = new THREE.PointLight(0x999999) // Gray
    pointLight.position.set(0, 200, 0)
    pointLight.castShadow = true
    let spotLight = new THREE.SpotLight(0x999999) // Gray
    spotLight.position.set(0, 200, 0)
    spotLight.target = sphere

    scene.add(ambientLight)
    scene.add(directionalLight)
    scene.add(pointLight)
    scene.add(spotLight)

    camera.position.set(-200, 400, -200)

    const minHeight = 50;

    function animate() {
        renderer.shadowMap.enabled = true

        if (camera.position.y < minHeight) {
            camera.position.y = minHeight;
        }

        camera.lookAt(scene.position)
        renderer.render(scene, camera)
        cameraControls.update()

        requestAnimationFrame(animate)
    }

    animate()
}

displayTexturedScene();