function fectchpokemon(){
const pokemonName = document.getElementById("pokemon-name").value.tolowerCase;
if (pokemonName ===""){
    alert("Ingrese Nombre de un pokemon por favor! ");
    return;
}
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
    .then(response => {
        if (!response.ok) {
            throw new Error('Pokemon no encontrado');
        }
        return response.json();
    })
    .then(data => displayPokemon(data))
    .catch(error => console.error('El error es', error));
    document.getElementById("pokemon info")
    .innerHTML = <P>${}   </P>
    
}