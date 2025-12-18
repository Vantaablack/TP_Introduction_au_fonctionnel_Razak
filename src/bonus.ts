export function executerBonus(): void {
    type Utilisateur = {
        nom: string;
        age: number;
        pays: string;
    };

    const donnees: Utilisateur[] = [
        { nom: "Alice", age: 25, pays: "France" },
        { nom: "Bob", age: 15, pays: "France" },
        { nom: "Charlie", age: 30, pays: "Spain" },
        { nom: "Diana", age: 22, pays: "France" },
    ];

    const estAdulteFrancais = (u: Utilisateur): boolean =>
        u.age >= 18 && u.pays === "France";

    const adultesFrancais = donnees.filter(estAdulteFrancais);

    const nomsTries = adultesFrancais
        .slice()
        .sort((a, b) => b.age - a.age)
        .map(u => u.nom);

    const sommeAges = adultesFrancais.reduce(
        (total, { age }) => total + age,
        0
    );

    const moyenneAge = sommeAges / adultesFrancais.length;

    console.log("Adultes français :", adultesFrancais);
    console.log("Noms triés :", nomsTries);
    console.log("Moyenne d’âge :", moyenneAge);
}
