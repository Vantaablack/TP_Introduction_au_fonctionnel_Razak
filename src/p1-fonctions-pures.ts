let compteur = 0;

export function executerP1(): void {
    const addition = (a: number, b: number): number => a + b;
    // add est prévisible car :
    // - elle dépend uniquement de ses paramètres a et b
    // - pour les mêmes entrées, elle retourne toujours le même résultat
    // - elle n’a aucun effet de bord (ne modifie rien en dehors de la fonction)

    const incrementer = (): number => ++compteur;
    // increment n’est pas prévisible car :
    // - elle dépend d’un état externe (la variable globale compteur)
    // - chaque appel modifie cet état (effet de bord)
    // - le résultat dépend donc du nombre d’appels précédents

    const resultatAddition = addition(2, 3);
    console.log("Addition :", resultatAddition);
    console.log("Addition :", resultatAddition);

    console.log("Incrément :", incrementer());
    console.log("Incrément :", incrementer());
}
