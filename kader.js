
let citations = [
    ["La vie est un mystère qu'il faut vivre, et non un problème à résoudre.", "Gandhi"],
    ["Le plus grand risque est de ne prendre aucun risque.", "Mark Zuckerberg"],
    ["Méritez votre statut de leader chaque jour.", "Mickael Jordan"],
    ["Soyez le changement que vous voulez voir dans le monde.", "Gandhi"],
    ["A chaque fois que vous vous retrouvez du même côté que la majorité, il est temps de prendre du recul, et de réfléchir.", "Mark Twain"],
    ["Seulement ceux qui prendront le risque d’aller trop loin découvriront jusqu’où on peut aller.", "T.S Elliot"],
    ["Le succès c’est tomber sept fois, se relever huit.", "Proverbe japonais"],
    ["Dans vingt ans vous serez plus déçus par les choses que vous n’avez pas faites que par celles que vous avez faites. Alors sortez des sentiers battus. Mettez les voiles. Explorez. Rêvez. Découvrez.", "Mark Twain"],
    ["Si vous attendez pour agir, tout ce que vous gagnerez, avec le temps, c’est de l’âge.", "Brian Tracy"],
    ["Quand on concentre son attention sur un seul projet, l’esprit suggère constamment des idées et des améliorations qui lui échapperaient s’il était occupé avec plusieurs projets en même temps.", "P.T. Barnum"],
    ["Se dédier à faire tout ce que l’on peut pour aider les autres à obtenir ce qu’ils veulent, c’est la clé du succès.", "Brian Sher"],
    ["Si vous pensez que vous êtes trop petit pour avoir de l’impact, essayez d’aller au lit avec un moustique.", "Anita Roddick"],
    ["Ne jugez pas chaque jour sur ce que vous récoltez, mais sur les graines que vous semez.", "Robert Louis Stevenson"],
    ["L’action est la clé fondamentale de tout succès.", "Pablo Picasso"],
    ["Le succès, c’est se promener d’échecs en échecs tout en restant motivé.", "Winston Churchill"],
    ["Votre avenir est créé par ce que vous faîtes aujourd’hui, pas demain.", "Robert T. Kiyosaki"],
    ["Ne vous découragez pas, c’est souvent la dernière clef du trousseau qui ouvre la porte.", "Zig Ziglar"],
    ["Pour gagner votre vie, apprenez à l’école. Pour gagner une fortune, apprenez par vous-même.", "Brian Tracy"],
    ["Les gagnants trouvent des moyens, les perdants des excuses…", "F. D. Roosevelt"],
    ["Vous n’êtes jamais trop vieux pour vous fixer de nouveaux buts, ou rendre vos rêves réalité.", "C.S. Lewis"],
    ["Un pessimiste voit la difficulté dans chaque opportunité. Un optimiste voit une opportunité dans chaque difficulté.", "Winston Churchill"],
    ["poisson ne connait pas bus mais y'a arret dans son corps","Barry mamadou" ],
    ["gombo connait pas arme mais quand on prepare ca tire","Barry mamadou"],
    ["c'est attieke qui fait huile","kamon lael"],
    ["dents pourri est mieux que bouche vide","cheik Amed"],
    ["un arbre qui tombe fait plus de bruit qu'une foret qui pousse","KouaKou Roxane"],
    ["je pense donc je suis ","othniel oka"],
    ["qui ne tente rien n'a rien","Miss Bledja"],
    ["je sais pas ce que je vais mettre ","AGBANHAN JEAN"],
    ["si tu as faim mange ","Mr Paul"],
    ["tant que le crapeau n'est pas encore tombe dans l'eau chaude il ne saura pas qu'il ya deux type d'eaux ","cherubain"],
    ["ne refuse jamais ton alloco a quelqu'un qui a deja banane non mure","Alice Robea"],
    ["Queen never cry","Noura"],
    ["Qui vivra verra","Anna"],
    ["c'est lorsque le coq finit sa ronde qu'il se permet de réveiller le village","Yann Wilfried"],
    ["On me reproche mon emotion , mais jamais ce qui l'a provoqué","Orphée Noura"],
    ["Tous les python ne sont pas venimeux ose donc te laisser mordre par l'un deux","Marie Prisca"],
    ["Le succes n'est pas final, l'echec n'est pas fatal : c'est le courage de continuer qui compte.","Melissa"],
    ["La trahison est réelle lorsque l'eau a participer a la cuisson du poisson", "Samira Kante"]
];
let citation = document.querySelector('#citation');
let nouveau = document.querySelector("#nouveau");
let auteur = document.querySelector("#auteur");
let dernier = 0;
let nombreAleatoire = 0;
function generernombreentier(max){
    return Math.floor(Math.random()*Math.floor(max));
}
function afficherCitation(index){
    citation.classList.add('fade-out');
    auteur.classList.add('fade-out');
    setTimeout(()=>{
        citation.textContent = citations[index][0];
        auteur.textContent = citations[index][1];
        citation.classList.remove('fade-out');
        auteur.classList.remove('fade-out');
    }, 180);
}
nouveau.addEventListener('click',()=>{
    do{
        nombreAleatoire = generernombreentier(citations.length);
    }while(nombreAleatoire == dernier)
    afficherCitation(nombreAleatoire);
    dernier = nombreAleatoire;
});

dernier = generernombreentier(citations.length);
afficherCitation(dernier);
