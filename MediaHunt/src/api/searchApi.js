import axios from 'axios';

const unsplashKey = import.meta.env.VITE_UNSPLASH_KEY
const unsplashApiUrl = "https://api.unsplash.com/search"

const fetchPhotos = async (query) => {
    try {

        const result = await axios.get(`${unsplashApiUrl}/photos`,
            {
                headers: {
                    Authorization: `Client-ID ${unsplashKey}`,
                },
                params: {
                    query
                }
            }
        )
        console.log(result)
    }
    catch (err) {
        console.log(err)
    }
}

export {
    fetchPhotos,
}