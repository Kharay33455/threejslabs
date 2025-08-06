import { FaRust } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";
import { BiLogoPostgresql } from "react-icons/bi";
import { FaCloud } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { PiSlideshowBold } from "react-icons/pi";
import { MdContactMail } from "react-icons/md";
import { navigateTo } from "./auxfuncs";
import { FaReact } from "react-icons/fa";
import { useEffect } from "react";
import { SiDjango } from "react-icons/si";
import { FaPython } from "react-icons/fa";



const Repertoire = ({ params }) => {
    const repData = params.skills.map((skill) => {
        let icon;
        let color;
        switch (skill.name.split(" ")[0]) {
            case "React":
                icon = <FaReact style={{ color: "#61DBFB" }} className="RepIcon" />;
                color = "#61DBFB"
                break;
            case "Django":
                icon = <SiDjango style={{ color: "#092E20" }} className="RepIcon" />;
                color = "#092E20";
                break;
            case "Python":
                icon = <FaPython style={{ color: "#376F9E" }} className="RepIcon" />
                color = "linear-gradient(45deg, #FFCB3A, #376F9E)";
                //#376F9E
                break;
            case "JavaScript":
                icon = <FaJs style={{ color: "#F7DF1E", background: "black" }} className="RepIcon" />;
                color = "linear-gradient(45deg, black, #F7DF1E)";
                break;
            case "Cloud":
                icon = <FaCloud style={{ color: "#2F65BB" }} className="RepIcon" />
                color = "linear-gradient(45deg, white, #2F65BB)";
                break;
            case "Postgres":
                icon = <BiLogoPostgresql style={{color:"#336691"}} className="RepIcon"/>;
                color = "linear-gradient(45deg, white, #336691)";
                break;
            case "C/C++":
                icon = <TbBrandCpp style={{color:"#004482"}} className="RepIcon"/>
                color="linear-gradient(45deg, white, #004482)"
                break;
            case "Node":
                icon = <FaNodeJs style={{color:"#80BD00", background:"black"}} className="RepIcon"/>
                color="linear-gradient(45deg, black, #80BD00)";
                break;
            case "Rust":
                icon = <FaRust style={{color:"#8C220E"}} className="RepIcon"/>
                color = "#8C220E";
                break;
            default:
                icon = <FaReact style={{ color: "black" }} className="RepIcon" />;
                color = "blue"
                break;
        }
        return { ...skill, icon: icon, color: color }
    });
    console.log(repData);

    useEffect(() => {
        setTimeout(() => {
            repData.forEach((item, index) => {
                document.getElementById(`progbar${index}`).style.width = `${item.experience}%`
            })
        }, 1000);
    }, []);

    return (
        <div className="Absolute">
            <div className="space-mono-bold-italic AbInner" style={{ width: `${window.innerWidth}`, height: `${window.innerHeight}` }}>
                <div>
                    <h2 style={{ fontSize: "2em" }}>
                        Repertoire
                    </h2>
                </div>

                <div style={{ overflowY: "scroll", height: "70vh", width: "100%" }}>
                    {
                        repData.map((skill, index) => (

                            <div className="RepList">
                                <div className="Center Vertically Horizontally">
                                    {index + 1}
                                </div>
                                <div className="Center Vertically">
                                    <div>
                                        <p>
                                            {skill.name}
                                        </p>
                                    </div>
                                    <div className="ProgWrapper">
                                        <div style={{ width: "0%", background: skill.color }} className="RepProgBar" id={`progbar${index}`}>

                                        </div>
                                        <div>
                                            {skill.icon}
                                        </div>
                                    </div>
                                </div>
                                <div>

                                </div>
                            </div>
                        ))
                    }

                </div>

                <div className="Buttons" style={{ width: "100vw" }}>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("index", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <FaHome className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("contact", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdContactMail className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("show", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdDesignServices className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("echos", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <PiSlideshowBold className="HomeIcon" />
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Repertoire;