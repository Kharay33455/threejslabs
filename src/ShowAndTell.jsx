import { navigateTo } from "./auxfuncs";
import { useState } from "react";
const ShowAndTell = ({ params }) => {
    console.log(params.showData)
    const ShowData = ({ params }) => {
        const [view, SetView] = useState(params.device);
        const showData = params.showData;
        return (
            <div>
                <div className="Center Horizontally">
                    {/* Image */}
                    <div className="Center Horizontally">
                        {
                            view === "mobile" &&
                            <img src={`${params.BH}${showData.phone_view}`} className="SingleSATImg" />
                        }
                        {
                            view === "desktop" &&
                            <img src={`${params.BH}${showData.laptop_view}`} />
                        }
                        {
                            view === "tablet" &&
                            <img src={`${params.BH}${showData.tablet_view}`} />
                        }
                    </div>

                    {/* Floating 3 buttons */}
                    <div style={{ display: "flex", gap: "10vmin" }}>
                        <div className="Center Vertically Horizontally">
                            <span className="Link" onClick={() => {
                                SetView("desktop");
                            }}>
                                Desktop
                            </span>
                        </div>
                        <div className="Center Vertically Horizontally">
                            <span className="Link" onClick={() => {
                                SetView("mobile");
                            }}>
                                Mobile
                            </span>
                        </div>
                        <div className="Center Vertically Horizontally">
                            <span className="Link" onClick={() => {
                                SetView("tablet");
                            }}>
                                Tablet
                            </span>
                        </div>
                    </div>




                </div>
                <div style={{ width: "100%", display: "grid", gap: "5vmin" }}>
                    <div>
                        <span>
                            {showData.proj_type}
                        </span>
                    </div>
                    <div>
                        <span>
                            {showData.details}
                        </span>
                    </div>
                    <div className="Buttons">
                        <div>
                            <a className="Link" href={showData.github} target="_blank">
                                Project Repo
                            </a>
                        </div>
                        <div>
                            <a className="Link" href={showData.url} target="_blank">
                                Project Demo
                            </a>
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Objective
                            </span>
                        </div>
                        <div>
                            {showData.objective}
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Challenges And Solutions
                            </span>
                        </div>
                        {
                            showData.challenges.map((challenge, index) =>
                                <div key={index}>
                                    <div>
                                        <span>
                                            <span style={{ textDecoration: "underline" }}>Challenge:</span> {challenge.challenge}
                                        </span>
                                    </div>
                                    <div>
                                        <span>
                                            <span style={{ textDecoration: "underline" }}>Solution:</span> {challenge.solution}
                                        </span>
                                    </div>
                                </div>
                            )
                        }
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Outcome
                            </span>
                        </div>
                        <div>
                            {showData.outcome}
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Role
                            </span>
                        </div>
                        <div>
                            {showData.role}
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Takeaway
                            </span>
                        </div>
                        <div>
                            {showData.takeaways}
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Tech Used
                            </span>
                        </div>
                        <div>
                            {showData.tech_used.map((tech, index) =>
                                <div key={index}>
                                    <span>
                                        {tech.name}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <div>
                            <span style={{ textDecoration: "underline" }}>
                                Key Features
                            </span>
                        </div>
                        {
                            showData.key_features.map((feature, index) =>
                                <div key={index}>
                                    {feature.name}: {feature.description}
                                </div>
                            )
                        }
                    </div>

                </div>
            </div>
        )
    }
    return (
        <div className="Absolute">
            <div className="space-mono-bold-italic AbInner" style={{ width: `${window.innerWidth}`, height: `${window.innerHeight}` }}>

                <div style={{ cursor: "pointer", width: "100%" }} className="Link" onClick={() => {
                    navigateTo("show", params.SetToggle, params.SetCurrScreen);
                }}>
                    Back To Show And Tell
                </div>
                <div>
                    <div>
                        <span>
                            {params.showData.name}
                        </span>
                    </div>
                </div>
                {
                    params.showData &&
                    <div style={{ height: "80vh", overflowY: "scroll", width: "100%" }}>
                        <ShowData params={{ showData: params.showData, device: params.device, BH: params.BH }} />
                    </div>
                }
            </div>
        </div>
    );
}

export default ShowAndTell;