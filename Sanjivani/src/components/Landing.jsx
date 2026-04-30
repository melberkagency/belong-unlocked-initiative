import '../css/landing.css';
import main from '../assets/LandImg.png';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
    const navigate = useNavigate();
    return(
        <div className="landing">
                <span className="left">
                    <div className="caption1">
                        <hr />
                        <h4>WE ARE BELONG UNLOCKED INITIATIVE</h4>
                    </div>
                    <div className="titles">
                        <div className="caption2">
                            <p>At <span> Belong Unlocked Initiative,</span> we work towards the betterment of our <span>world</span> </p>
                        </div>
                        <div className="caption3">
                            <p>Belong Unlocked Initiative is an LGBTQ oraganization working with MSMs, bisexuals and queers individuals in different diversities to provide services that build self sufficiency.
                            </p>
                        </div>
                        <div className="btns">
                            <button onClick={() => window.open("mailto:Belongunlockedinitiative@gmail.com", "_blank", "noopener noreferrer")} type="button" className="btn btn-outline-info">Know More</button>
                            <button type="button" className="btn btn-success" onClick={()=>navigate("/donate")}>DONATE</button>
                        </div>
                    </div>

                </span>
                <span className="right">
                    <img src={main} alt="Smiling Faces" />
                </span>
            </div>
    );
}