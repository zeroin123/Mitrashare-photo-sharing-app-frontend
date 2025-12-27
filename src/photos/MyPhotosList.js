import React from 'react';
import {PhotosListItem} from './PhotosListItem.js';
import {NewPhotoButton} from './NewPhotoButton.js'

export const MyPhotosList = ({ isLoading, photos }) => {
    if (isLoading) {
        return <p>Loading your photos...</p>;
    }

    if (photos.length === 0) {
        return <p>You have no photos. Upload some!</p>;
    }

    return (
        <div className="photos-list">
            {photos.map(photo => (
                <PhotosListItem key={photo._id} photo={photo} />
            ))}
            <NewPhotoButton/>
        </div>
  
    );
};
