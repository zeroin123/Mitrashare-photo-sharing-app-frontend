import React from 'react';
import { useProtectedResource } from '../data/index.js';
import {MyPhotosList} from './MyPhotosList.js';
import {SharedPhotosList} from './SharedPhotosList.js';

export const BrowsePhotosPage = () => {
    const {
        isLoading: isLoadingMyPhotos,
        data: myPhotos,
    } = useProtectedResource('/my-photos', []);
    const {
        isLoading: isLoadingSharedPhotos,
        data: sharedPhotos,
    } = useProtectedResource('/shared-photos', []);
    const isLoading = isLoadingMyPhotos || isLoadingSharedPhotos;
    console.log(myPhotos, sharedPhotos);
    return(
            <>
                <h1>Browse Away</h1>
                <h2 className='section-header'>Your Photos</h2>
                <MyPhotosList 
                    isLoading = {isLoading}
                    photos={myPhotos} />
                <h2 className='section-header'>Photos Shared With You</h2>
                <SharedPhotosList 
                    isLoading = {isLoading}
                    photos={sharedPhotos} />
            </>
       
    )
}