export default function selectSpecials (
    {special} 
) {

    const result = special.map((e) => {
        const {id, name, icon, description = 'Описание недоступно'} = e;
        return {id, name, icon, description};
    });
    return result;
}
