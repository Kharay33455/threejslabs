import { FaHome } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { PiSlideshowBold } from "react-icons/pi";
import { MdContactMail } from "react-icons/md";
import { navigateTo } from "./auxfuncs";


const Show = ({ params }) => {
    

    const SingleShow = ({ params }) => {
        console.log(params.project.name);
        return (
            <div className="SATObj" style={{ backgroundImage: `url(${params.BH}${params.project.phone_view})` }} onClick={() => {
                params.SetShowData(params.project);
                navigateTo("singleShow", params.SetToggle, params.SetCurrScreen);
            }}>

                <div className="SATObjInner">
                    <div>
                        <span>
                            {params.project.name}
                        </span>
                    </div>
                    <div style={{ overflow: "hidden" }}>

                        <span style={{ fontSize: "0.8em" }} >
                            {params.project.objective}
                        </span>

                    </div>
                    <div>
                        <span className="Link">
                            Read More
                        </span>
                        <br />
                        <span className="Link">
                            <a href={params.project.url} target="_blank">
                                Visit Project Url
                            </a>
                        </span>
                    </div>
                </div>
            </div>
        )
    }
    return (
        <div className="Absolute">
            <div className="AbInner space-mono-bold-italic" style={{ width: `${window.innerWidth}`, height: `${window.innerHeight}` }}>
                <div>
                    <h1>
                        Show and tell
                    </h1>
                </div>
                <div className="SATWrap">
                    {
                        params.projects.map((project, index) => (
                            <SingleShow params={{ "BH": params.BH, "project": project, "index": index, "SetToggle": params.SetToggle, "SetCurrScreen": params.SetCurrScreen, "SetShowData":params.SetShowData }} />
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
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("repertoire", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <GiSkills className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("echos", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <PiSlideshowBold className="HomeIcon" />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Show;