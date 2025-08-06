import { MdDesignServices } from "react-icons/md";
import { PiSlideshowBold } from "react-icons/pi";
import { MdContactMail } from "react-icons/md";
import { GiSkills } from "react-icons/gi";
import { FaHandPointDown } from "react-icons/fa";
import { navigateTo } from "./auxfuncs";


const Index = ({ params }) => {
    return (
        <div>
            <div id="Index" className="Absolute">
                <div style={{ height: "30vh", display: "grid" }}>
                    <h1 id="Header" className="space-mono-bold">
                        NOSAKHARE KINGSLEY
                    </h1>

                    {/* Mobile buttons */}
                    <div className="Buttons Mobile" style={{ alignSelf: "flex-end" }}>
                        <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                            navigateTo("contact", params.SetToggle, params.SetCurrScreen);
                        }}>
                            <MdContactMail className="HomeIcon" />
                        </div>

                        <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                            navigateTo("repertoire", params.SetToggle, params.SetCurrScreen);
                        }}>
                            <GiSkills className="HomeIcon" />
                        </div>
                    </div>
                    {/* Mobile buttons end*/}
                </div>
                {/* Desktop Buttons */}
                <div className="Center Vertically Buttons Desktop">
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("show", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdDesignServices className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("repertoire", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <GiSkills className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("echos", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <PiSlideshowBold className="HomeIcon" />
                    </div>
                </div>
                {/* Desktop Buttons Ends */}
                <div id="Info">
                    {/* Mobile buttons */}
                    <div className="Buttons Mobile">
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
                    {/* Mobile buttons end */}
                    <div>
                        <p id="InfoText" className="space-mono-bold">
                            Full Stack Software Engineer.<br />Knack for interactive and scalable 2D and 3D Mobile and Desktop web application.<br />Doing random interesting stuff ?! Tell me about it.
                        </p>
                    </div>
                    {/* Desktop Button */}
                    <div className="Buttons Desktop">
                        <div className="Center" style={{ marginTop: "10vh", gap: "5vh" }}>
                            <div className="Center Horizontally">
                                <FaHandPointDown className="HomeIcon" />
                            </div>
                            <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                                navigateTo("contact", params.SetToggle, params.SetCurrScreen);
                            }}>
                                <MdContactMail className="HomeIcon" />
                            </div>
                        </div>
                    </div>
                    {/* Desktop Button Ends*/}
                </div>

                {/* Tablet buttons */}
                <div className="Buttons Tablet" style={{ alignSelf: "flex-end", marginBottom: "5vh" }}>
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
                        navigateTo("repertoire", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <GiSkills className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("echos", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <PiSlideshowBold className="HomeIcon" />
                    </div>
                </div>
                {/* Tablet buttons end */}
            </div>
        </div>
    );
};

export default Index;
