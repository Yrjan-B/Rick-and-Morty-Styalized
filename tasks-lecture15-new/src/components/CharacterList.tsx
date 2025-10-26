import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";
import { ICharacter } from "../interfaces/ICharacter";
import RickAndMortyService from "../services/RickAndMortyService";

const CharacterList = () => {

    const [characters, setCharacters] = useState<ICharacter[]>([]);

    useEffect(() => {
        getAllCharacters();
    }, []);

    const getAllCharacters = async () => {
        const allCharacters = await RickAndMortyService.getAllCharacters();
        const characterById = allCharacters.map((character: ICharacter, index: number) => {
            return {
                ...character,
                id: index + 1
            }
        });
        setCharacters(characterById);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 media gap-4 w-full">
            {
                characters.map((character: ICharacter, index) => (
                    <CharacterCard
                        key={index + 1}
                        {...character}
                    ></CharacterCard>
                ))
            };
        </div>
    );
}

export default CharacterList;