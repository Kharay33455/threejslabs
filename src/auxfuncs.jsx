import * as THREE from "three";
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';

const DisplayMessage = (message, background, textColor) => {
    const msgText = document.createElement("p");
    msgText.textContent = message;
    msgText.className = "DisplayMsgText";
    msgText.style.color = textColor;

    const textDiv = document.createElement("div");
    textDiv.className = "DisplayMsgTextDiv Center Vertically Horizontally"
    textDiv.style.background = background;
    textDiv.appendChild(msgText);


    const displayMsgDiv = document.createElement("div");
    displayMsgDiv.className = "Center Vertically Horizontally DisplayMsgWrapper"
    displayMsgDiv.appendChild(textDiv);

    document.body.appendChild(displayMsgDiv);
    setTimeout(() => {
        displayMsgDiv.style.top = "5vh";
        setTimeout(() => {
            displayMsgDiv.style.top = "-10vh";
            setTimeout(() => {
                document.body.removeChild(displayMsgDiv);
            }, 3000);
        }, 3000);
    }, 100);


}

const createCanvas = () => {
    const canvas = document.createElement("canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.sqrt(centerX ** 2 + centerY ** 2); // ensure gradient reaches corners

    const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,       // inner circle
        centerX, centerY, radius   // outer circle
    );

    gradient.addColorStop(0, 'rgba(6, 6, 68, 1)');
    gradient.addColorStop(1, "rgba(14, 15, 21, 1)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    return canvas;
};


const getDist = (a, b) => {
    if (a > b) {
        return a - b
    } else {
        return b - a
    }
}



const moveCam = (camera, cord, to, dist) => {
    const by = 1;
    const byMax = 10;
    if (camera.position[cord] > to) {
        if (dist > 100) {
            camera.position[cord] -= byMax;
        } else {
            camera.position[cord] -= by;
        }
    } else if (camera.position[cord] < to) {
        if (dist > 100) {
            camera.position[cord] += byMax;
        } else {
            camera.position[cord] += by;
        }
    }

};





// exports 

export const SetScene = () => {
    // create background;
    const canvas = createCanvas();
    const sceneTexture = new THREE.CanvasTexture(canvas);
    // set scene
    const scene = new THREE.Scene();
    scene.background = sceneTexture;
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    return { renderer: renderer, camera: camera, scene: scene }
}

export const MiddleCube = (device) => {

    // create cube
    const cubeSize = device === "mobile" ? window.innerWidth * 0.04 : (device === "tablet" ? window.innerWidth * 0.02 : window.innerWidth * 0.015);
    const geo = new THREE.SphereGeometry(cubeSize, 64, 64);
    const texture = new THREE.TextureLoader().load("./mesh.jpg");
    const material = new THREE.MeshPhongMaterial({ map: texture });
    const cube = new THREE.Mesh(geo, material);
    cube.position.set(0, 0, 0)
    return cube;
}

export const TestCube = (x, y, z) => {
    const geometry = new THREE.SphereGeometry(20, 64, 64);
    const texture = new THREE.TextureLoader().load("./mesh.png");
    const material = new THREE.MeshPhongMaterial({ map: texture });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(x, y, z);
    return cube;
}



export const changeCam = (camera, x, y, z) => {
    const distZ = getDist(camera.position.z, z);
    const distX = getDist(camera.position.x, x);
    const distY = getDist(camera.position.y, y);
    moveCam(camera, "x", x, distX);
    moveCam(camera, "y", y, distY);
    moveCam(camera, "z", z, distZ);
}

export const SubmitMessage = async (inputForm, BH, fetching, SetF) => {
    if (fetching) {
        return;
    }
    SetF(true);
    const form = new FormData(inputForm);
    const resp = await fetch(`${BH}/message/`, {
        method: "POST",
        body: form
    });
    if (resp.status) {
        SetF(false);
    }
    if (resp.status === 200) {
        DisplayMessage("Your message was received", "rgba(130, 240, 13, 1)", "white")
    } else if (resp.status === 400) {
        const result = await resp.json();
        DisplayMessage(result['err'], "rgba(206, 79, 43, 1)", "white")
    } else {
        DisplayMessage("An unexpected error has occured", "rgba(206, 79, 43, 1)", "white");
    }

}

export const HeaderText = (text, x, y, z, scene) => {
    const loader = new FontLoader();
    const size = window.innerHeight > window.innerWidth ? window.innerWidth : window.innerHeight;
    loader.load("/fonts/helvetiker_regular.typeface.json", function (font) {
        const textGeo = new TextGeometry(text, {
            font: font,
            size: size / 200,
            height: 2,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 1,
            bevelSize: 0.5,
            bevelSegments: 5
        });
        const textMat = new THREE.MeshPhongMaterial({ color: 0xff00ff });
        const textMesh = new THREE.Mesh(textGeo, textMat);
        textMesh.position.set(x - (window.innerWidth / 50), y + window.innerHeight / 30, z);
        textMesh.rotation.x = 0.2
        scene.add(textMesh)
    });
}

export const navigateTo = (screen, SetToggle, SetCurrScreen) => {
    SetToggle(false);
    SetCurrScreen(screen);
}

export const createStars = (scene) => {

    const starCount = 50000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3); // x, y, z for each star

    for (let i = 0; i < starCount * 3; i++) {
        starPositions[i] = (Math.random() - 0.5) * 5000; // Spread in all directions
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    // Star material (tiny white dots)
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1,
        sizeAttenuation: true
    });

    // Create Points
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

}