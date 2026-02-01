// OBJECTES
let salaris = {
    John: 30_000,
    Mary: 40_000,
    Robert: 50_000
}

// 1. Suma tots els salaris de l'objecte fent servir un for.. in.
let suma1 = 0;
for (let persona in salaris) {
    suma1 += salaris[persona];
}
console.log("1:", suma1);

// 2. Suma tots els salaris de l'objecte fent servir Object.keys en un for.
let suma2 = 0;
for (let key of Object.keys(salaris)) {
    suma2 += salaris[key];
}
console.log("2:", suma2);
// 3. Suma tots els salaris de l'objecte fent servir Object.values en un for.
let suma3 = 0;
for (let value of Object.values(salaris)) {
    suma3 += value;
}
console.log("3:", suma3);
// 4. Suma tots els salaris de l'objecte fent servir Object.entries en un for.
let suma4 = 0;
for (let [key, value] of Object.entries(salaris)) {
    suma4 += value;
}
console.log("4:", suma4);

let ladder = {
    step: 0,
    up: function(){
        this.step++;
    },
    down: function(){
        this.step--;
    },
    showStep: function(){
        console.log(this.step);
    }
}

// 5. Per què el primer fragment funciona bé i el segon no? Com s'arreglaria el problema?
// Fragment a:
// ladder.up();
// ladder.up();
// ladder.down();
// ladder.showStep();
// Fragment b:
// ladder.up().up().down().showStep();
// ladder.up().up().down().showStep(); 
// LLISTES

let llista = ["Cervantes", "Quevedo", "Lope de Vega", "Calderón"];

// La resta de tasques es fan a partir de la variable llista. Printa per consola, en cada cas, el resultat de l'operació.

// 6. Afegeix un element al final de la llista
llista.push("Góngora");
console.log("6:", llista);
// 7. Elimina el darrer element de la llista
llista.pop();
console.log("7:", llista);
// 8. Elimina el primer element de la llista
llista.shift();
console.log("8:", llista);
// 9. Afegeix un element al principi de la llista
llista.unshift("Garcilaso");
console.log("9:", llista);


// 10. Afegeix tres elements entre "Quevedo" i "Lope de Vega"
llista.splice(2, 0, "Autor1", "Autor2", "Autor3");
console.log("10:", llista)
// 11. Elimina el segon i el tercer elements de la llista
llista.splice(1, 2);
console.log("11:", llista);
// 12. Crea una llista2 amb els dos darrers elements de la llista (mètode splice)
let llista2 = llista.splice(-2);
console.log("12 llista2:", llista2);
console.log("llista:", llista);
// 13. Crea una llista3 amb els dos darrers elements de la llista (mètode slice)
let llista3 = llista.slice(-2);
console.log("13 llista3:", llista3);
// 14. Concatena llista3 al final de llista2
let llista4 = llista2.concat(llista3);
console.log("14 llista4:", llista4);
// 15. Elimina el 2n element de la llista4
llista4.splice(1, 1);
console.log("15:", llista4);
// 16. Printa per consola els elements de llista4, un a un
  console.log("16:");
for (let element of llista4) {
    console.log(element);
}
// 17. Printa per consola les claus de llista4, una a una
console.log("17:");
for (let index in llista4) {
    console.log(index);
}
// 18. Fes servir el mètode forEach per printar per consola tots els elements de 
console.log("18:");
llista4.forEach(el => console.log(el));
// 19. Ordena alfabèticament la llista4
llista4.sort();
console.log("19:", llista4);
// 20. Ordena la llista4 pel nombre de lletres de cada element, de menor nombre de lletres a major
llista4.sort((a, b) => a.length - b.length);
console.log("20:", llista4);