import '../css/donate.css';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import BackToTop from "../components/BackToTop";
import PageHeader from '../components/PageHeader';
import { useState } from 'react';

const DONATION_EMAIL = 'Belongunlockedinitiative@gmail.com';

export default function Donate() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [amount, setAmount] = useState(100);

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        if (!trimmedName || !trimmedEmail) return;

        const subject = encodeURIComponent(`Donation request — $${amount} USD`);
        const body = encodeURIComponent(
            `Hello,\n\n` +
            `I would like to donate $${amount} USD to the Belong Unlocked Initiative.\n\n` +
            `Name: ${trimmedName}\n` +
            `Email: ${trimmedEmail}\n\n` +
            `I am not paying through a card or payment app on this website. Please reply with the correct bank or wire transfer details so I can complete my donation.\n\n` +
            `Thank you.`
        );
        window.location.href = `mailto:${DONATION_EMAIL}?subject=${subject}&body=${body}`;
    };

    return (
        <>
            <Navbar />
            <PageHeader title={"Donate Now"} path={"/donate"} name={"Donate"} />

            <div className="donations">
                <div className="container">
                    <div className="donate">
                        <div className="row align-items-center">
                            <div className="col-lg-7">
                                <div className="donate-content">
                                    <div className="section-header">
                                        <p>Donate Now</p>
                                        <h2>Support dignity, safety, and justice</h2>
                                    </div>
                                    <div className="donate-text">
                                        <p>
                                            Choose an amount in US dollars and send a donation request by email. We do not collect card payments or use Razorpay (or any payment gateway) on this site—you will receive bank details by email so you can transfer safely offline.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-5">
                                <div className="donate-form">
                                    <div className="donate-email-notice" role="note">
                                        <strong>Email-only donations.</strong> Submitting the form opens your email app with your chosen amount. We will confirm and send wire or bank transfer instructions—nothing is charged online here.
                                    </div>
                                    <form onSubmit={handleSubmit}>
                                        <div className="control-group">
                                            <input
                                                onChange={(e) => setName(e.target.value)}
                                                id="name"
                                                type="text"
                                                className="form-control"
                                                placeholder="Your name"
                                                required
                                                autoComplete="name"
                                                value={name}
                                            />
                                        </div>
                                        <div className="control-group">
                                            <input
                                                onChange={(e) => setEmail(e.target.value)}
                                                value={email}
                                                id="email"
                                                type="email"
                                                className="form-control"
                                                placeholder="Your email"
                                                required
                                                autoComplete="email"
                                            />
                                        </div>
                                        <div className="btn-group" role="group" aria-label="Donation amount in US dollars">
                                            <input type="radio" className="btn-check" name="donationAmount" id="amt100" defaultChecked onChange={() => setAmount(100)} />
                                            <label htmlFor="amt100" className="btn btn-custom btn-outline-warning"><span className="me-1" aria-hidden>$</span>100</label>

                                            <input type="radio" className="btn-check" name="donationAmount" id="amt250" onChange={() => setAmount(250)} />
                                            <label htmlFor="amt250" className="btn btn-custom btn-outline-warning"><span className="me-1" aria-hidden>$</span>250</label>

                                            <input type="radio" className="btn-check" name="donationAmount" id="amt500" onChange={() => setAmount(500)} />
                                            <label htmlFor="amt500" className="btn btn-custom btn-outline-warning"><span className="me-1" aria-hidden>$</span>500</label>
                                        </div>
                                        <div>
                                            <button className="btn btn-custom" type="submit" style={{ borderRadius: "12px" }}>
                                                Continue with email
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <BackToTop />
        </>
    );
}
