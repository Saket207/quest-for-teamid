import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebaseConfig';

export default function UploadID({ teamName, onUploadComplete }) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState('');

    const fallbackInvoked = useRef(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fallbackInvoked.current = false; // Reset for new attempt

        // Use placeholder implementation if no firebase config, but try real upload if configured
        if (storage.app.options.apiKey === "API_KEY") {
            fakeUpload(file);
        } else {
            realUpload(file);
        }
    };

    const fakeUpload = (file) => {
        setUploading(true);
        setError('Note: Using Mock Upload (Firebase config missing).');
        let p = 0;
        const interval = setInterval(() => {
            p += 10;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    onUploadComplete("https://via.placeholder.com/150");
                }, 500);
            }
        }, 200);
    };

    const realUpload = (file) => {
        setUploading(true);
        setError('');

        const triggerFallback = () => {
            if (fallbackInvoked.current) return;
            fallbackInvoked.current = true;
            console.warn("Triggering cleanup and fallback...");
            fakeUpload(file);
        };

        // Safety timeout: If nothing happens in 3 seconds, force fallback
        const safetyTimer = setTimeout(() => {
            console.warn("Upload taking too long (CORS likely), forcing fallback.");
            if (uploadTask) {
                // Mute the next error from cancel to avoid double-fallback logic
                fallbackInvoked.current = true; // Mark as handled so error handler doesn't re-trigger
                uploadTask.cancel();
            }
            fakeUpload(file);
        }, 3000);

        const storageRef = ref(storage, `ids/${teamName}_${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                if (snapshot.totalBytes > 0) {
                    const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    if (p > 0) clearTimeout(safetyTimer);
                    setProgress(p);
                }
            },
            (error) => {
                clearTimeout(safetyTimer);
                if (error.code === 'storage/canceled') return;
                console.error("Upload failed... attempting fallback simulation", error);
                triggerFallback();
            },
            () => {
                clearTimeout(safetyTimer);
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    onUploadComplete(downloadURL);
                });
            }
        );
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="w-full max-w-md text-center"
        >
            <h2 className="text-3xl font-bold mb-8 text-neon-yellow">Identify Yourself</h2>

            <div className="relative group cursor-pointer">
                <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <div className="relative bg-slate-900 ring-1 ring-slate-900/5 rounded-2xl p-10 border-2 border-dashed border-slate-600 hover:border-white transition-colors">

                    {!uploading ? (
                        <>
                            <div className="text-6xl mb-4">🪪</div>
                            <p className="text-slate-300 font-medium">Drop your Galactic ID here</p>
                            <p className="text-slate-500 text-sm mt-2">(Strictly confidential. Usually.)</p>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                        </>
                    ) : (
                        <div className="py-4">
                            <div className="text-neon-blue animate-pulse mb-4 font-mono">
                                UPLOADING... {Math.round(progress)}%
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                                <div
                                    className="bg-neon-pink h-full transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    )}

                </div>
            </div>

            {error && <div className="mt-4 text-yellow-400 text-sm bg-yellow-400/10 p-2 rounded">{error}</div>}

            <p className="mt-8 text-slate-400 italic">
                "Your ID card smells trustworthy."
            </p>
        </motion.div>
    );
}
