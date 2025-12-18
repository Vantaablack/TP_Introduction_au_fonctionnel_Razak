export function executerP2(): void {
    const etudiant = { nom: "Leo", note: 14 };

    const mettreAJourNote = (
        e: { nom: string; note: number },
        nouvelleNote: number
    ) => ({ ...e, note: nouvelleNote });

    const etudiantMisAJour = mettreAJourNote(etudiant, 18);

    console.log("Étudiant original :", etudiant);
    console.log("Étudiant modifié :", etudiantMisAJour);
}
