import { ICharacter } from "../interfaces/ICharacter";



interface CharacterCardProps extends ICharacter {
    children?: React.ReactNode
}


const CharacterCard = ({ id, name, status, species, image, children }: CharacterCardProps) => {
    const isLiving = status !== "Dead";


    return (
        <div className="bg-gray-100 m-1 h-30 rounded-2xl hover:bg-gray-600 hover:text-white flex flex-row">
            <img src={image}
                className=" rounded-l-2xl"
            />
            <div className="flex flex-col m-2 text-center justify-center">
                <p className="font-bold">Id {id}: {name}</p>
                <p className={isLiving ? "text-green-600" : "text-red-600"}>
                    Status: {isLiving ? "Living" : "Dead"}
                </p>
                <p className=" font-light italic">{species}</p>
                {children}
            </div>

        </div>
    )
};

export default CharacterCard;