class De {
    constructor(nombreFaces) {
            this.nombreFaces=nombreFaces;
    }
    lancer() { Math.floor(math.random()*this.nombreFaces)+1}
};
console.log(monDe.lancer());

class Joueur {
    constructor() {
        this.nom=nom;
        this.score=0;
        this.pointsTour=0;
    }
    ajouterPointsAuScore() { this.score+=this.pointsTour; this.pointsTour=0};
    ajouterPointsAuTour(points) { this.pointsTour+=points};
    perdrePointsTour () { this.pointsTour=0};
};


class Jeu {
    constructor() {
        this.de = new De(6);
        this.nombreDeTour=0;
this.mesJoueurs = [ new Joueur("raf la menace"), new Joueur("alex for sure")]
this.index=0;
};
    changerJoueur() { this.index==0 ? this.index=1 : this.index=0}
    lancer() { 
        let JoueurEnCours = this.mesJoueurs[this.index];
    let resultatLancer = this.de.lancer();
    if (resultatLancer == 1 ) { JoueurEnCours.perdrePointsTour(), this.changerJoueur(); return}
    JoueurEnCours.ajouterPointsAuTour();
    };

    conserver() {
        let JoueurEnCours = this.mesJoueurs[this.index];
        if (JoueurEnCours.pointsTour==0) {return};
        JoueurEnCours.ajouterPointsAuScore();
        if (JoueurEnCours.score>=30) {console.log("Victoire"); return};
        this.changerJoueur();
    }
};

let monDe = new De(6);
let hassan = new Joueur("hassan le best");
let monjeu = new Jeu();
console.log("joueur en cours : " + monjeu.mesJoueurs[monjeu.index].nom);
monjeu.changerJoueur()
console.log("Joueur en cours : " + monjeu.mesJoueurs[monjeu.index].nom);

hassan.ajouterPointsAuTour(monDe.lancer());
hassan.ajouterPointsAuTour(monDe.lancer());
console.log(hassan.pointsTour);
hassan.ajouterPointsAuScore();
console.log(hassan.pointsTour + "  score: "+ hassan.score);
document.querySelector("#lancer").addEventListener('click', ()=>  {monJeu.lancer()});
document.querySelector("#conserver").addEventListener('click', ()=> );
