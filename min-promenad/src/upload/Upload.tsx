import { useState } from 'react';
import './Upload.css';
import { getCurrentLocation } from '../getCurrentLocation';

function Upload() {


    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [steps, setSteps] = useState('');
    const [isSubmitDisabled, setSubmitDisabled] = useState(false);

    const submitForm = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('title', title);
        formData.append('message', message);
        formData.append('timestamp', Math.floor(Date.now() / 1000).toString());
        formData.append('steps', steps.toString())
        const position = await getCurrentLocation();

        if (file) {
            formData.append('photo', file);
        }

        if (position) {
            formData.append('long', position.lng.toString());
            formData.append('lat', position.lat.toString());
        }

        try {
            setSubmitDisabled(true);
            const response = await fetch('/checkpoint/add', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const result = await response.json();

            console.log('Sparat:', result);

            // Töm formuläret
            setTitle('');
            setMessage('');
            setSteps('');
            setFile(null);

            alert('Checkpoint sparad!');
        } catch (err) {
            console.error(err);
            alert(err)
            alert('Kunde inte spara checkpoint');
        } finally {
            setSubmitDisabled(false);
        }
    };

    return (
        <div className='Upload'>

            <form onSubmit={submitForm}>
                <h2>Ny checkpoint</h2>

                <div>
                    <label>Titel</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Meddelande</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                    />
                </div>

                <div>
                    <label>Antal steg</label>
                    <input type="number"
                        value={steps}
                        onChange={(e) => setSteps(e.target.value)}
                    />
                </div>

                <div>
                    <label>Bild</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files?.length) {
                                setFile(e.target.files[0]);
                            }
                        }}
                    />
                </div>

                <br />

                <button type="submit" disabled={isSubmitDisabled}>
                    Spara checkpoint
                </button>
            </form>
        </div>
    );
}


export default Upload;