import './App.css'
import * as THREE from 'three';
import { useEffect, useState, useRef } from "react";
import { SetScene, MiddleCube, TestCube, changeCam, createStars } from "./auxfuncs";
import Index from './Index';
import Contact from './Contact';
import Repertoire from './Repertoire';
import Show from './Show';
import Echos from './Echos';
import ShowAndTell from './ShowAndTell';


function App() {

  const [fetching, SetF] = useState(false);

  //single show render
  const [showData, SetShowData] = useState(null);

  // set scene
  const device = window.innerWidth <= 600 ? "mobile" : (window.innerWidth <= 1024 ? "tablet" : "desktop");
  const [currScreen, SetCurrScreen] = useState("index");
  const currScreenRef = useRef(currScreen);
  const [data, SetData] = useState(null);
  const BH = import.meta.env.VITE_APP_BH;

  useEffect(() => {
    (async function () {
      try {

        const resp = await fetch(`${BH}/get-data`);
        if (resp.status === 200) {
          const result = await resp.json();
          SetData(result);
        }
      } catch (error) {
        alert(error);
      }
    })();
  }, []);
  const screens = {
    index: { x: 0, y: 0, z: 100 }, contact: { x: -120, y: 200, z: -1500 },
    repertoire: { x: 200, y: -200, z: 1500 }, show: { x: -450, y: 500, z: -1200 },
    echos: { x: 500, y: 1000, z: 1200 }, singleShow: { x: 1000, y: 100, z: -1000 }
  };

  const [toggleRender, SetToggle] = useState(true);
  const toggleRef = useRef(toggleRender);


  const { renderer, camera, scene } = SetScene();
  const cube = MiddleCube(device);
  const light = new THREE.DirectionalLight("white", 10);
  light.position.set(5, 10, 7.5);
  // create cube
  const contactCube = TestCube(screens.contact.x, screens.contact.y, screens.contact.z);
  const showCube = TestCube(screens.show.x, screens.show.y, screens.show.z);


  createStars(scene);

  // add objects to scene
  scene.add(cube);
  scene.add(light);
  scene.add(contactCube);
  scene.add(showCube);
  // position camera
  camera.position.z = 100
  camera.lookAt(0, 0, 0)

  const animate = () => {
    cube.rotation.x += 0.001;
    cube.rotation.y += 0.001;
    cube.rotation.z += 0.001;
    if (!toggleRef.current) {
      switch (currScreenRef.current) {
        case "index":
          changeCam(camera, screens.index.x, screens.index.y, screens.index.z);
          if (camera.position.x === screens.index.x && camera.position.y === screens.index.y && camera.position.z === screens.index.z) {
            SetToggle(true);
          }
          break;
        case "contact":
          changeCam(camera, screens.contact.x, screens.contact.y, screens.contact.z);
          if (camera.position.x === screens.contact.x && camera.position.y === screens.contact.y && camera.position.z === screens.contact.z) {
            SetToggle(true);
          }
          break;
        case "repertoire":
          changeCam(camera, screens.repertoire.x, screens.repertoire.y, screens.repertoire.z);
          if (camera.position.x === screens.repertoire.x && camera.position.y === screens.repertoire.y && camera.position.z === screens.repertoire.z) {
            SetToggle(true);
          }
          break;
        case "show":
          changeCam(camera, screens.show.x, screens.show.y, screens.show.z);
          if (camera.position.x === screens.show.x && camera.position.y === screens.show.y && camera.position.z === screens.show.z) {
            SetToggle(true);
          }
          break;
        case "echos":
          changeCam(camera, screens.echos.x, screens.echos.y, screens.echos.z);
          if (camera.position.x === screens.echos.x && camera.position.y === screens.echos.y && camera.position.z === screens.echos.z) {
            SetToggle(true);
          }
          break;

        case "singleShow":
          changeCam(camera, screens.singleShow.x, screens.singleShow.y, screens.singleShow.z);
          if (camera.position.x === screens.singleShow.x && camera.position.y === screens.singleShow.y && camera.position.z === screens.singleShow.z) {
            SetToggle(true);
          }
          break;


        default:
          break;
      }
    }
    const canvas = Array.from(document.getElementsByTagName("canvas"));
    if (canvas.length > 1) {
      canvas.forEach((canva, index) => {
        if (index !== 0) {
          document.body.removeChild(canva);
        }
      })
    }

    renderer.render(scene, camera);
  };

  useEffect(() => {
    currScreenRef.current = currScreen;
    toggleRef.current = toggleRender;
    console.log(currScreen, toggleRender);
  }, [currScreen, toggleRender]);

  useEffect(() => {
    renderer.setAnimationLoop(animate);
  }, []);


  return (
    <div>
      {
        currScreen === "index"
        &&
        toggleRender
        &&
        <Index params={{ "SetCurrScreen": SetCurrScreen, "SetToggle": SetToggle }} />
      }
      {
        currScreen === "contact" && toggleRender &&
        <Contact params={{ BH: BH, fetching: fetching, SetF: SetF, "SetCurrScreen": SetCurrScreen, "SetToggle": SetToggle }} />
      }
      {
        currScreen === "repertoire" && toggleRender &&
        <Repertoire params={{ "SetCurrScreen": SetCurrScreen, "SetToggle": SetToggle, "skills": data['skills'] }} />
      }
      {
        currScreen === "show" && toggleRender &&
        <Show params={{ "SetCurrScreen": SetCurrScreen, "SetToggle": SetToggle, "projects": data['projects'], "BH": BH, "SetShowData":SetShowData }} />
      }

      {currScreen === "echos" && toggleRender &&
        <Echos params={{ "SetCurrScreen": SetCurrScreen, "SetToggle": SetToggle, "echos":data["echos"], "device":device, "BH":BH }} />
      }

      {
        currScreen === "singleShow" && toggleRender &&
        <ShowAndTell params={{"showData":showData, "SetCurrScreen":SetCurrScreen, "SetToggle":SetToggle, "device":device, "BH":BH}}/>
      }
    </div>
  )
}

export default App
