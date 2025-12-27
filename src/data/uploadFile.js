import {getAuth} from 'firebase/auth'

export const uploadFile = async (url,formData) => {
    const user = getAuth().currentUser
    if(!user){
        console.log("Error: Unauthorized")
    }
    const response = await fetch (url,{
        method: 'post',
        body: formData,
        headers: {
            AuthToken: await user.getIdToken()
        }
    })
    return response;
}