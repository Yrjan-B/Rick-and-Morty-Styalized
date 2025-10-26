import { useEffect, useState } from "react";
import RickAndMortyService from "../services/RickAndMortyService";
import { ILocations } from "../interfaces/ILocations";
import LocationsCard from "./LocationsCard";


const LocationsList = () => {

    const [locations, setLocations] = useState<ILocations[]>([]);

    useEffect(() => {
        getAllLocations()
    }, []);

    const getAllLocations = async () => {
        const allLocations = await RickAndMortyService.getAllLocations();
        const locationsById = allLocations.map((location: ILocations, index: number) => {

            return {
                ...location,
                id: index + 1
            }
        });
        setLocations(locationsById);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 media gap-4 w-full">
            {
                locations.map((location: ILocations, index) => (
                    <LocationsCard
                        key={index + 1}
                        {...location}
                    ></LocationsCard>
                ))
            };
        </div>
    )
};

export default LocationsList;