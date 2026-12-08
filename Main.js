// Inizio
console.log("Riempi la caldaia con l'acqua");
console.log("Inserisci il filtro");
console.log("Riempi il filtro di caffè");
console.log("Avvita la moka e mettila sul fuoco");

let check = false;

// Il ciclo si ripete finché il caffè non è salito
while (!check) {
  check = confirm("Il caffè è salito?");
  if (!check) {
    console.log("Aspetta");
  }
}

// ramo V: il caffè è salito
console.log("Spegni il fuoco");
console.log("Versa il caffè nella tazzina");

let sugar = confirm("Vuoi lo zucchero?");

if (sugar) {
  // ramo V
  console.log("Aggiungi zucchero e mescola");
}

alert("Caffè pronto!");
console.log("Caffè pronto!");
// Fine