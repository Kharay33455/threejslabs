import { FaHome } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { PiSlideshowBold } from "react-icons/pi";
import { GiSkills } from "react-icons/gi";
import { SubmitMessage, navigateTo } from "./auxfuncs";

const Contact = ({ params }) => {

    return (
        <div className="Absolute">
            <div className="Center Vertically Horizontally AbInner" style={{ width: `${window.innerWidth}`, height: `${window.innerHeight}` }}>
                <div className="Center Horizontally">
                    <div style={{ width: "80vmin" }} className="space-mono-bold-italic">
                        <h1>
                            Leave a message for me.
                        </h1>
                        <p>
                            I'll get back to you as soon as i can.
                        </p>
                        <br />
                        <form id="messageForm">
                            <div className="FormWrap">
                                <label>
                                    Your name:
                                </label>
                                <div>
                                    <input name="sender" type="text" className="Form" placeholder="Nice to meet you." />
                                </div>
                            </div>

                            <div className="FormWrap">
                                <label>
                                    Your email:
                                </label>
                                <div>
                                    <input name="email" type="email" className="Form" placeholder="Stored encrypted. Never sold." />
                                </div>
                            </div>

                            <div className="FormWrap">
                                <label>
                                    Message Title:
                                </label>
                                <div>
                                    <input name="title" type="text" className="Form" placeholder="What's happening?" />
                                </div>
                            </div>

                            <div className="FormWrap">
                                <label>
                                    Message:
                                </label>
                                <div>
                                    <textarea className="Form" rows="3" name="message">

                                    </textarea>
                                </div>
                            </div>
                        </form>

                        <div className="Center Horizontally Vertically">

                            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => { SubmitMessage(document.getElementById("messageForm"), params.BH, params.fetching, params.SetF) }}>
                                {
                                    params.fetching ? <span>Sending...</span> : "Send Message"
                                }

                            </button>
                        </div>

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
                    <div className="HomeIconCont Center Vertically Horizontally" onClick={()=>{
                        navigateTo("show", params.SetToggle, params.SetCurrScreen);
                    }}>
                        <MdDesignServices className="HomeIcon" />
                    </div>
                    <div className="HomeIconCont Center Vertically Horizontally"onClick={()=>{
                        navigateTo("echos", params.SetToggle, params.SetCurrScreen);
                    }}> 
                        <PiSlideshowBold className="HomeIcon" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact;