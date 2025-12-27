import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {uploadFile} from '../data/index.js'

export const UploadPhotoPage = () => {
    const [titleValue, setTitleValue] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const navigate = useNavigate();

    const beginUpload = async () => {
        const formData = new FormData();
        formData.append('title', titleValue);
        formData.append('file', selectedFile);
        await uploadFile('/upload', formData);
        alert('Successfully uploaded photo!');
        navigate('/');
    }

    return (
        <div className="centered-container">
            <h1>Upload A New Photo</h1>
            <label>
                Title:
                <input
                    type="text"
                    placeholder="Enter a title for the new photo"
                    className="full-width space-after"
                    value={titleValue}
                    onChange={e => setTitleValue(e.target.value)} />
            </label>
            <input
                type="file"
                className="full-width space-after"
                accept="image/png, image/jpeg, image/jpg"
                onChange={e => {
                    const file = e.target.files[0];
                    setSelectedFile(file);
                }} />
            <button
                className="full-width"
                onClick={beginUpload}
            >Upload</button>
        </div>
    );
}