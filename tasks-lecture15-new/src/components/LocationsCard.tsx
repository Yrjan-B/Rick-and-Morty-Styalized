import { ILocations } from "../interfaces/ILocations";

interface LocationsCardProps extends ILocations {
    children?: React.ReactNode
}

const LocationsCard = ({ id, name, type, dimension, children }: LocationsCardProps) => {

    return (
        <div className="bg-gray-100 m-1 h-30 rounded-2xl hover:bg-gray-600 hover:text-white flex flex-row">
            <div className="flex flex-col m-2 text-center justify-center">
                <p className="font-bold">Id {id}: {name}</p>
                <p className=" font-bold">
                    Type: {type};
                </p>
                <p className=" font-light italic">Dimension: {dimension}</p>
                {children}
            </div>

        </div>
    )
}

export default LocationsCard;