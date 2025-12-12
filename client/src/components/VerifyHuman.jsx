import ReCAPTCHA from "react-google-recaptcha";
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function VerifyHuman({ onVerify }) {
    const [token, setToken] = useState(null);

    const handleChange = (value) => {
        console.log("Captcha value:", value);
        setToken(value);
    };

    const handleConfirm = () => {
        if (token) onVerify(token);
    };

    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center space-y-6 w-full max-w-md bg-dark-card/50 p-8 rounded-2xl border border-neon-blue/30 backdrop-blur-sm"
        >
            <h2 className="text-3xl font-bold text-neon-blue">Security Scan</h2>

            <div className="text-slate-300 text-center italic">
                {token
                    ? "Verification Complete: You are 92% human, 8% suspicious."
                    : "Please prove you are not a robot (or a very smart toaster)."}
            </div>

            <div className="p-1 bg-gradient-to-br from-neon-blue to-neon-pink rounded-lg min-h-[78px] min-w-[304px] flex justify-center">
                <div className="bg-slate-900 rounded p-4 w-full flex justify-center">
                    {!siteKey || siteKey === 'your_site_key_here' ? (
                        <div className="text-red-400 text-sm">
                            Error: VITE_RECAPTCHA_SITE_KEY not set in .env
                        </div>
                    ) : (
                        <ReCAPTCHA
                            sitekey={siteKey}
                            onChange={handleChange}
                            theme="dark"
                        />
                    )}
                </div>
            </div>

            <button
                disabled={!token}
                onClick={handleConfirm}
                className={`px-6 py-3 rounded-lg font-bold transition-all ${token
                    ? 'bg-neon-blue text-slate-900 hover:shadow-[0_0_15px_#4deeea]'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
            >
                {token ? "Proceed to Registration" : "Scan Required"}
            </button>
        </motion.div>
    );
}
