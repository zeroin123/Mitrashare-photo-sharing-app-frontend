import React from 'react';
import {PhotosListItem} from './PhotosListItem.js';

export const SharedPhotosList = ({ isLoading, photos }) => {
    if (isLoading) {
        return <p>Loading your photos...</p>;
    }

    if (photos.length === 0) {
        return <p>Have your friends share some photos with you!</p>;
    }

    return (
        <div className="photos-list">
        {photos.map(photo => (
            <PhotosListItem key={photo._id} photo={photo} />
        ))}
        </div>
    );
};