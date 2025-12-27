import React from 'react';
import {useParams} from 'react-router-dom'
import { postWithCredentials, useProtectedResource } from '../data';
import {SharedEmailsList} from './SharedEmailsList.js'
import {useUser} from '../auth/index.js'

export const PhotoDetailPage = () => {
    const {id} = useParams()
    const {
        isLoading,
        data:photo,
        setData: setPhoto
    } = useProtectedResource(`/photos/${id}`,{})
    const {user} = useUser()
    const shareWithEmails = async (email)=>{
        const response = await postWithCredentials(`/photos/${id}/share`,{email});
        const updatedPhoto = await response.json()
        setPhoto(updatedPhoto)
    }
    return(
       isLoading
       ?<p>Loading...</p>
       :(
        <div className='centered-container'>
            <h1>{photo.title}</h1>
            <img 
                src = {photo.url}
                width  = '750'
                height = '850'
                alt = {photo.title}/>
        <div>
            {photo.ownerId===user.uid &&(
                <SharedEmailsList
                    emails = {photo.sharedWithEmails}
                    onShare ={shareWithEmails}/>)}
        </div>
        </div>
       )
    )

}