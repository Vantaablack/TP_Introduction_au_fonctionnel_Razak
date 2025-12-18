export function executerP4(): void {
    const nombres = [1, 2, 3, 4, 5, 6];

    const estPair = (n: number): boolean => n % 2 === 0;

    const resultat = nombres
        .filter(estPair)
        .map(n => n * 2)
        .reduce((total, n) => total + n, 0);

    console.log("Résultat 4.1 :", resultat);

    const somme = (tab: number[]): number =>
        tab.reduce((acc, valeur) => acc + valeur, 0);

    const moyenne = (tab: number[]): number =>
        somme(tab) / tab.length;

    const produit = (tab: number[]): number =>
        tab.reduce((acc, valeur) => acc * valeur, 1);

    console.log("Somme :", somme(nombres));
    console.log("Moyenne :", moyenne(nombres));
    console.log("Produit :", produit(nombres));
}
