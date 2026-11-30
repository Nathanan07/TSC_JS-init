// ==========================================
// Classe CompteCourant
// ==========================================

class CompteCourant {
    public numCompte: number;
    private solde: number;
    public limiteDecouvert: number;
    public historique: Array<Operation>;

    constructor(numCompte: number, soldeInitial: number, limiteDecouvert: number) {
        this.numCompte = numCompte;
        this.solde = soldeInitial;
        this.limiteDecouvert = limiteDecouvert;
        this.historique = [];
    }

    getSolde(): number {
        return this.solde;
    }

    crediter(montant: number): void {
        if (montant > 0) {
            this.solde += montant;

             // Création de l'opération
            const operation = new Operation(
                new Date().toLocaleString(),
                montant,
                "Crédit du compte"
            );

            // Ajout dans l'historique
            this.historique.push(operation);

            console.log("Crédit effectué.");
        } else {
            console.log("Le montant doit être positif.");
        }
    }

    debiter(montant: number): boolean {
        if (montant > 0 && this.solde - montant >= -this.limiteDecouvert) {
            this.solde -= montant;

            // Création de l'opération avec un montant négatif
            const operation = new Operation(
                new Date().toLocaleString(),
                -montant,
                "Débit du compte"
            );

            // Ajout dans l'historique
            this.historique.push(operation);

            console.log("Débit effectué.");
            return true;
        } else {
            console.log("Débit refusé : découvert dépassé.");
            return false;
        }
    }
}


// ==========================================
// Classe Personne
// ==========================================

class Personne {
    public nom: string;
    public prenom: string;
    public dateNaissance: string;

    constructor(nom: string, prenom: string, dateNaissance: string) {
        this.nom = nom;
        this.prenom = prenom;
        this.dateNaissance = dateNaissance;
    }
}


// ==========================================
// Classe Client (hérite de Personne)
// ==========================================

class Client extends Personne {
    public idClient: number;
    public comptes: Map<number, CompteCourant>;

    constructor(
        nom: string,
        prenom: string,
        dateNaissance: string,
        idClient: number
    ) {
        super(nom, prenom, dateNaissance);

        this.idClient = idClient;
        this.comptes = new Map<number, CompteCourant>();
    }

    associerCompte(compte: CompteCourant): void {
        this.comptes.set(compte.numCompte, compte);
    }
}

class Operation {
    public date: string;
    public montant: number;
    public description: string; 

    constructor(date: string, montant: number, description: string) {
        this.date = date;
        this.montant = montant;
        this.description = description;
    }
}

// ==========================================
// Tests
// ==========================================

// Création d'un compte
const compte1 = new CompteCourant(1001, 500, 200);

console.log("Solde initial :", compte1.getSolde(), "€");

// Crédit de 150 €
compte1.crediter(150);

console.log("Solde après crédit :", compte1.getSolde(), "€");

// Débit de 300 €
const resultatDebit1 = compte1.debiter(300);

console.log("Débit accepté ?", resultatDebit1);
console.log("Solde après débit :", compte1.getSolde(), "€");

// Débit de 600 € (devrait être refusé)
const resultatDebit2 = compte1.debiter(600);

console.log("Débit accepté ?", resultatDebit2);
console.log("Solde après tentative :", compte1.getSolde(), "€");

// Affichage de l'historique
console.log("Historique des opérations :");
console.log(compte1.historique);