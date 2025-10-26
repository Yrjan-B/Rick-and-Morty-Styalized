import axios from "axios";


const RickAndMortyService = (
    () => {

        const endpoints = {
            "characters": "https://rickandmortyapi.com/api/character",
            "locations": "https://rickandmortyapi.com/api/location",
        }

        const getAllCharacters = async () => {
            try {
                const response = await axios.get(endpoints.characters);
                return response.data.results;

            } catch (error) {
                // Handle axios errors specifically
                if (axios.isAxiosError(error)) {
                    console.error('Axios error:', error.response);
                    return { error: 'Failed to fetch data', details: error.response };
                } else {
                    // Handle unexpected errors
                    console.error('Unexpected error:', error);
                    return { error: 'An unexpected error occurred' };
                }
            }
        }

        const getAllLocations = async () => {
            try {
                const response = await axios.get(endpoints.locations);
                return response.data.results
            } catch (error) {
                // Handle axios errors specifically
                if (axios.isAxiosError(error)) {
                    console.error('Axios error:', error.response);
                    return { error: 'Failed to fetch data', details: error.response };
                } else {
                    // Handle unexpected errors
                    console.error('Unexpected error:', error);
                    return { error: 'An unexpected error occurred' };
                }
            }
        }

        const getCharactersById = async (id: number) => {
            try {
                const response = await axios.get(`${endpoints.characters}/${id}`)
                return response.data
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.error('Axios error', error.response);
                    return {error: 'Failed to fetch data', details: error.response}
                } else {
                    console.error('Unexpected error', error);
                    return { error: 'An unexpected error has ocurred' };
                }
            }
        }

        return {
            getAllCharacters,
            getAllLocations,
            getCharactersById
        }
    }
)();

export default RickAndMortyService;