export function executerP3(): void {
    const appliquerNFois = (
        f: (x: number) => number,
        n: number,
        valeurInitiale: number
    ): number => {
        let resultat = valeurInitiale;

        for (let i = 0; i < n; i++) {
            resultat = f(resultat);
        }

        return resultat;
    };

    const doubler = (x: number): number => x * 2;

    console.log("Appliquer N fois :", appliquerNFois(doubler, 3, 1));
}
