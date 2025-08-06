import { useEffect, useCallback } from "react";
import { navigateTo } from "./auxfuncs";
import { FaHome } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { GiSkills } from "react-icons/gi";
import { MdContactMail } from "react-icons/md";

const Echos = ({ params }) => {

    // scan all elements and get elem with x bound closest to desired location..1/3 view port
    const observer = useCallback((echoElems, start) => {
        let finalElem = undefined;
        echoElems.map((item) => {
            const x = item.getBoundingClientRect().x;
            let distance = x - start;
            if (distance < 0) {
                distance = distance * -1;
            }
            if (finalElem) {
                if (distance < finalElem.distance) {
                    finalElem = { item: item, distance: distance };
                }
            }

            if (!finalElem) {
                finalElem = { item: item, distance: distance };
            }

        });
        echoElems.map((item) => {
            const array = Array.from(item.classList);
            if (array.includes("Expand")) {
                item.classList.remove("Expand");
            }
        });

        const array = Array.from(finalElem.item.classList);

        if (!array.includes("Expand")) {
                finalElem.item.classList.add("Expand");
        }
    }, []);


    useEffect(() => {
        if (params.echos) {
            const echoElems = Array.from(document.getElementsByClassName("EchoObserver"));
            const start = window.innerWidth / 3;
            observer(echoElems, start);
            const onScroll = () => observer(echoElems, start)
            document.getElementById("EchosWrap").addEventListener("scroll", onScroll);
        }
    }, [params.echos]);

    const SingleEcho = ({ params }) => {
        const echo = params.echo;
        console.log(params);
        console.log(echo);
        return (

            <div style={{ width: "30vw" }}>
                <a href={`${params.BH}/designs/${echo.project}/`} target="_blank">
                {
                    params.device === "mobile"
                    &&
                    <img src={`${params.BH}${echo.screenshotPhone}`} style={{ minWidth: "30vw" }} />
                }
                {
                    params.device === "tablet"
                    &&
                    <img src={`${params.BH}${echo.screenshotiPad}`} style={{ minWidth: "30vw" }} />
                }
                {
                    params.device === "desktop"
                    &&
                    <img src={`${params.BH}${echo.screenshotLaptop}`} style={{ minWidth: "30vw" }} />
                }
                </a>
            </div>
        )
    }

    return (
        <div className="Absolute">
            <div className="AbInner space-mono-bold-italic">
                <div>
                    <h1 style={{ fontSize: "2em" }}>
                        Echos
                    </h1>
                </div>
                <div id="EchosWrap" className="Center Vertically">
                    <div style={{ minWidth: "30vw" }}>

                    </div>
                    {
                        params.echos.map((item, index) =>
                            <div key={index} className="EchoObserver">
                                <SingleEcho params={{ echo: item, BH: params.BH, device: params.device }} />
                            </div>
                        )
                    }
                    <div style={{ minWidth: "30vw" }}>

                    </div>

                </div>
                <div className="Buttons" style={{ width: "100vw" }}>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("index", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <FaHome className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("repertoire", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <GiSkills className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("show", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdDesignServices className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={() => {
                        navigateTo("contact", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdContactMail className="HomeIcon" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Echos;