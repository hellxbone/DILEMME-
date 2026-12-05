// Direct, personal choices. Contexts are everyday people, plans and objects.
const domain=(name,emoji,contexts,text)=>({name,emoji,contexts:contexts.split('~'),pairs:text.trim().split('\n').map(line=>line.split('|'))});
export const domains=[
domain('Ton entourage',['🤝','💬'],`ton meilleur ami~ton frère~ta sœur~ton partenaire~ta mère`, `
Prêter 500 € à {x} sans date de remboursement|Refuser le prêt à {x} et risquer de créer un malaise
Dire à {x} que sa tenue ne lui va pas|Laisser {x} sortir en disant que sa tenue est bien
Dire franchement à {x} que son cadeau ne te plaît pas|Garder le cadeau de {x} et faire semblant de l'adorer
Héberger {x} trois mois dans ton salon|Payer un mois de loyer à {x} pour garder ton intimité
Annuler ta soirée pour aider {x} à déménager|Garder ta soirée et laisser {x} se débrouiller
Prêter ta voiture à {x} malgré ton inquiétude|Dire non à {x} même si cette aide est sa seule solution
Dire à {x} que ses messages te fatiguent|Répondre moins à {x} sans lui expliquer pourquoi
Dire à {x} que tu n'aimes pas son nouveau partenaire|Attendre que {x} te demande ton avis
Récupérer rapidement les 50 € que {x} te doit|Attendre que {x} y pense sans jamais les réclamer
Passer une soirée seul avec {x}|Voir {x} seulement dans un grand groupe de proches
Aider {x} pendant tout ton dimanche|Donner 100 € à {x} pour qu'il trouve une autre aide
Accompagner {x} à une sortie qui ne te plaît pas|Faire ce que tu aimes de ton côté sans {x}
Écouter {x} se plaindre chaque soir|Dire à {x} que tu n'as plus l'énergie de tout écouter
Dire à {x} que son repas est trop salé|Finir ton assiette chez {x} sans rien dire
Prêter ton logement à {x} pendant tes vacances|Garder ton logement vide pour ne pas te faire de souci
Parler tout de suite d'un malaise avec {x}|Attendre de voir si le malaise avec {x} disparaît
Laisser {x} choisir votre prochaine sortie|Choisir la sortie pour être sûr de passer un bon moment avec {x}
Faire 100 km pour voir {x} une heure|Voir {x} moins souvent mais pendant plusieurs jours
Accepter une critique franche venant de {x}|Demander à {x} de garder pour lui les avis que tu n'as pas sollicités
Dire à {x} que tu as besoin de distance|Prendre discrètement tes distances avec {x}
`),
domain('Tes week-ends',['🧳','🏡'],`un week-end à la mer~un week-end à la montagne~un week-end en ville~un week-end à la campagne~un week-end chez des amis`, `
Partir vendredi soir pour {x} en étant fatigué|Partir samedi reposé et raccourcir {x}
Organiser {x} plusieurs mois à l'avance|Décider de {x} au dernier moment
Dépenser 300 € pour {x} sans cuisiner ni ranger|Dépenser 100 € pour {x} en gérant tous les repas et le ménage
Faire {x} avec ton couple sans tes amis|Faire {x} avec tes amis sans ton couple
Dormir tard pendant {x}|Te lever tôt pour profiter de chaque heure de {x}
Prévoir une activité chaque jour pendant {x}|Ne rien programmer pour {x}
Prendre un petit logement confortable pour {x}|Prendre un grand logement vieillissant pour {x}
Partager les frais de {x} à égalité|Payer uniquement ce que tu consommes pendant {x}
Accepter un programme qui ne te ressemble pas pour {x}|Faire une partie de {x} seul à ton rythme
Revenir tôt dimanche après {x}|Profiter de {x} jusqu'au soir et commencer la semaine fatigué
Inviter un ami de plus à {x} au dernier moment|Préserver le petit groupe prévu pour {x}
Faire {x} avec des inconnus sympathiques|Faire {x} avec tes proches malgré leurs petites habitudes agaçantes
Avoir du beau temps mais un logement bruyant pendant {x}|Avoir de la pluie mais un logement parfait pendant {x}
Cuisiner chaque jour pour économiser pendant {x}|Payer plus pour ne jamais cuisiner pendant {x}
Faire toutes les visites prévues pendant {x}|Renoncer à la moitié des visites pour vraiment te reposer pendant {x}
Garder ton téléphone allumé pendant {x}|Être injoignable pendant {x}
Partir pour {x} même si un proche boude ton absence|Annuler {x} pour éviter une dispute familiale
Partager ta chambre pendant {x} pour réduire le prix|Payer beaucoup plus pour être seul pendant {x}
Préparer toutes les réservations de {x}|Ne rien organiser mais accepter les choix des autres pour {x}
Refaire {x} dans un endroit que tu adores|Choisir un lieu inconnu pour {x}, sans garantie de l'aimer
`),
domain('Tes vacances',['☀️','🧭'],`à la mer~à la montagne~à l'étranger~à la campagne~dans une grande ville`, `
Passer une semaine confortable {x}|Passer trois semaines très simples {x}
Partir {x} chaque année au même endroit|Changer de destination {x} chaque année
Partir {x} seul et choisir tout ton programme|Partir {x} à plusieurs et négocier chaque journée
Prendre tes vacances {x} hors saison sans tes amis|Partir {x} avec tes amis en payant deux fois plus cher
Dormir dans un petit logement bien situé {x}|Dormir dans un grand logement éloigné de tout {x}
Dépenser tes économies pour un beau voyage {x}|Rester raisonnable pour garder de l'argent au retour de tes vacances {x}
Faire beaucoup de photos pendant tes vacances {x}|Profiter de tes vacances {x} sans presque aucune photo
Dormir dans une chambre partagée {x}|Réduire ton séjour {x} pour payer une chambre individuelle
Partir {x} avec quelqu'un de très organisé|Partir {x} avec quelqu'un qui improvise tout
Goûter uniquement des plats inconnus pendant ton séjour {x}|Manger surtout ce que tu connais pendant ton séjour {x}
Rester dix jours au même endroit {x}|Changer de logement tous les deux jours {x}
Partager une maison avec ta famille {x}|Prendre un logement séparé {x} et les voir moins
Partir {x} avec ton ex dans le groupe de potes|Renoncer au voyage {x} pour ne pas croiser ton ex
Prévoir chaque dépense avant de partir {x}|Fixer une somme globale et improviser tes dépenses {x}
Partir {x} sans aucune connexion internet|Partir {x} avec une connexion mais être sollicité chaque jour
Te lever tôt pendant tes vacances {x}|Te coucher très tard pendant tes vacances {x}
Passer tes vacances {x} sans aucune tâche ménagère|Doubler la durée de tes vacances {x} en faisant toutes les corvées
Voyager léger pour ton séjour {x}|Emporter de quoi faire face à toutes les situations {x}
Passer toutes tes vacances {x} avec ton partenaire|Garder la moitié de tes vacances {x} pour tes amis
Avoir un itinéraire parfait mais imposé pour tes vacances {x}|Choisir librement ton itinéraire {x} et te tromper parfois
`),
domain('Chez toi',['🏠','🛋️'],`dans une grande ville~dans une petite ville~à la campagne~près de la mer~près de ta famille`, `
Habiter dans 40 m² {x} sans crédit|Habiter dans 100 m² {x} avec un crédit pendant vingt ans
Louer un logement parfait {x}|Acheter un logement moyen {x}
Vivre {x} à cinq minutes de tes amis|Vivre {x} dans une maison plus grande à une heure de tes amis
Avoir un jardin {x} mais beaucoup d'entretien|Avoir un balcon {x} et presque aucun entretien
Vivre seul {x} en surveillant tes dépenses|Vivre en colocation {x} avec un budget confortable
Avoir un petit logement calme {x}|Avoir un grand logement bruyant {x}
Faire tous les travaux toi-même {x}|Payer les travaux {x} et repousser tes vacances
Déménager {x} dans un lieu mieux adapté à ta vie|Rester {x} dans le logement où tu as tous tes souvenirs
Avoir une chambre supplémentaire {x}|Avoir une pièce de vie beaucoup plus grande {x}
Habiter {x} sans place pour recevoir|Habiter {x} avec de la place mais un loyer qui te serre le budget
Avoir un logement ancien plein de charme {x}|Avoir un logement neuf très pratique {x}
Acheter plus petit {x} pour vivre seul|Acheter plus grand {x} en partageant le logement
Habiter {x} près de tout sans intimité|Habiter {x} au calme en prenant la voiture pour chaque sortie
Payer plus cher {x} pour avoir une vue agréable|Payer moins cher {x} et garder les volets souvent fermés
Avoir des voisins très présents {x}|Avoir des voisins qui ne te parlent jamais {x}
Habiter {x} dans un logement impeccable mais impersonnel|Habiter {x} dans un logement imparfait qui te ressemble
Avoir une grande cuisine {x}|Avoir une grande salle de bains {x}
Garder un meuble sentimental encombrant {x}|Te séparer du meuble pour retrouver de l'espace {x}
Laisser tes proches passer sans prévenir chez toi {x}|Exiger qu'on te prévienne avant de venir chez toi {x}
Déménager souvent pour améliorer ton logement {x}|Rester longtemps au même endroit {x} même s'il n'est pas idéal
`),
domain('Au restaurant',['🍽️','💶'],`dans une pizzeria~dans une brasserie~dans un restaurant chic~dans un restaurant de bord de mer~dans un petit bistrot`, `
Payer chacun sa consommation {x}|Diviser l'addition à égalité {x} même si tu as pris moins
Dire au serveur que ton plat est mauvais {x}|Finir ton plat {x} pour éviter la discussion
Prendre ton plat préféré {x}|Commander quelque chose d'inconnu {x}
Manger un plat exceptionnel dans une salle bruyante {x}|Manger un plat moyen dans une ambiance parfaite {x}
Offrir le repas à tout le monde {x} une seule fois|Partager l'addition et sortir plus souvent {x}
Attendre une heure pour une excellente table {x}|Manger immédiatement à une table moyenne {x}
Prendre entrée et plat {x}|Prendre plat et dessert {x}
Choisir le moins cher {x} pour rester dans ton budget|Prendre ce qui te fait envie {x} et économiser sur ta prochaine sortie
Inviter quelqu'un {x} en annonçant ton budget|Inviter quelqu'un {x} sans oser parler du prix
Signaler une erreur de cinq euros sur l'addition {x}|Laisser passer l'erreur {x} pour ne pas casser l'ambiance
Réserver toujours la même table {x}|Tester une table différente à chaque visite {x}
Partager tous les plats {x}|Garder ton assiette rien que pour toi {x}
Accepter que les autres goûtent dans ton assiette {x}|Dire clairement que tu ne partages pas ton plat {x}
Rester deux heures à discuter après le repas {x}|Partir juste après avoir fini de manger {x}
Dire franchement que le lieu choisi ne te plaît pas {x}|Suivre le groupe {x} sans faire de remarque
Prendre un menu complet {x} mais ne pas finir|Prendre un seul plat {x} et risquer d'avoir encore faim
Manger tôt pour être tranquille {x}|Manger tard pour profiter d'une ambiance animée {x}
Payer le repas {x} quand ton ami a oublié sa carte|Lui demander de te faire un virement avant de payer {x}
Demander à changer de table {x} à cause du bruit|Garder ta table {x} pour ne déranger personne
Faire confiance aux avis en ligne pour choisir {x}|Te fier au décor pour choisir ta table {x}
`),
domain('Les invitations',['🎉','🛋️'],`un anniversaire~un mariage~un repas de famille~une pendaison de crémaillère~une soirée entre potes`, `
Aller à {x} où tu ne connais presque personne|Refuser {x} et passer la soirée seul
Arriver à l'heure à {x} et aider aux préparatifs|Arriver en retard à {x} quand l'ambiance est déjà lancée
Dire que tu n'as pas envie de venir à {x}|Inventer une excuse pour ne pas aller à {x}
Inviter ton partenaire à {x} même s'il risque de s'ennuyer|Aller sans ton partenaire à {x}
Rester jusqu'à la fin de {x} en étant épuisé|Partir tôt de {x} en passant pour celui qui casse l'ambiance
Offrir un cadeau choisi avec soin pour {x}|Donner de l'argent pour {x} pour être sûr de ne pas te tromper
Venir seul à {x} et rencontrer du monde|Venir à {x} avec un proche et rester surtout avec lui
Passer toute la soirée de {x} à discuter avec les mêmes amis|Profiter de {x} pour parler à des personnes que tu connais peu
Faire trois heures de route pour {x}|Manquer {x} mais envoyer un cadeau et un message personnel
T'asseoir à côté d'un inconnu pendant {x}|T'asseoir près de quelqu'un que tu connais mais qui t'agace pendant {x}
Organiser {x} chez toi et gérer le rangement|Payer une salle pour {x} et réduire le budget du repas
Faire une surprise pour {x}|Demander précisément ce qui ferait plaisir pour {x}
Accepter une invitation de dernière minute à {x}|Refuser {x} pour garder la soirée tranquille que tu avais prévue
Prendre en charge la musique de {x}|Laisser les autres choisir la musique de {x}, même si tu la détestes
Venir à {x} sans cadeau mais aider toute la soirée|Venir à {x} avec un beau cadeau et ne t'occuper de rien
Faire des photos de {x} pour tout le monde|Profiter de {x} sans sortir ton téléphone
Passer la nuit sur place après {x}|Rentrer dormir chez toi après {x}, même tard
Venir à {x} même si ton ex est invité|Éviter {x} pour ne pas recroiser ton ex
Dire à l'organisateur de {x} que l'ambiance te déplaît|Rester poli pendant {x} et ne plus revenir la prochaine fois
Faire {x} avec dix proches dans une ambiance simple|Faire {x} avec cinquante personnes dans un beau lieu
`),
domain('La vie à deux',['❤️','🧭'],`les vacances~les week-ends~les soirées à deux~les achats pour la maison~les sorties entre amis`, `
Laisser ton partenaire décider pour {x}|Décider pour {x} et assumer les remarques ensuite
Tout planifier ensemble pour {x}|Garder chacun une grande liberté pour {x}
Payer à parts égales pour {x}|Payer selon les revenus de chacun pour {x}
Avoir exactement les mêmes goûts pour {x}|Avoir des goûts très différents pour {x} et te faire surprendre
Tout négocier avant de commencer pour {x}|Commencer sans tout régler et discuter ensuite pour {x}
Faire des concessions sur {x} sans les compter|Compter les concessions sur {x} pour alterner équitablement
Parler franchement d'un désaccord sur {x} devant vos proches|Attendre d'être seuls pour parler d'un désaccord sur {x}
Garder un budget commun pour {x}|Garder des budgets séparés pour {x}
Organiser une surprise pour {x}|Demander exactement ce que ton partenaire veut pour {x}
Choisir toujours la solution la plus économique pour {x}|Dépenser davantage pour {x} et réduire un autre plaisir
Faire tout ensemble pour {x}|Garder une partie de {x} chacun de votre côté
Dire immédiatement quand quelque chose te déplaît pour {x}|Laisser passer les petits désaccords pour {x}
Accepter les habitudes de ton partenaire pour {x}|Lui demander de changer une habitude qui t'agace pour {x}
Faire passer vos envies de couple avant celles des proches pour {x}|Adapter {x} aux attentes de vos proches
Prévoir un roulement strict pour les décisions sur {x}|Laisser décider celui qui y tient le plus pour {x}
Raconter vos désaccords sur {x} à ton meilleur ami|Garder vos désaccords sur {x} entre vous deux
Privilégier la tranquillité pour {x}|Privilégier les nouveautés pour {x}, même fatigantes
Respecter un engagement pris ensemble pour {x}|Changer d'avis pour {x} et demander à l'autre de s'adapter
Dire que tu veux moins de {x} ensemble|Continuer {x} au même rythme pour ne pas le blesser
Garder vos petites habitudes pour {x}|Repartir de zéro pour {x} et essayer autre chose
`),
domain('Les gros achats',['🛍️','💰'],`un nouveau téléphone~un canapé~un ordinateur~un vélo~un appareil photo`, `
Acheter {x} neuf et le garder longtemps|Acheter {x} d'occasion et en changer plus souvent
Acheter {x} immédiatement à crédit|Attendre six mois pour payer {x} comptant
Acheter {x} de grande qualité sans partir en vacances|Acheter {x} moins cher et garder tes vacances
Choisir {x} parce qu'il te plaît|Choisir {x} parce que les avis sont excellents
Acheter {x} en magasin en payant 15 % de plus|Commander {x} en ligne en gérant seul les éventuels problèmes
Acheter {x} avec ton partenaire et le partager|Acheter {x} moins cher pour toi tout seul
Faire réparer ton ancien équipement au prix de la moitié de {x}|Acheter directement {x}
Acheter {x} très pratique mais peu joli|Acheter {x} magnifique mais moins pratique
Demander conseil à dix personnes avant d'acheter {x}|Choisir {x} seul pour ne pas te laisser influencer
Acheter {x} pendant les soldes sans pouvoir bien le tester|Payer {x} au prix normal après l'avoir essayé tranquillement
Choisir {x} dans une marque connue|Choisir {x} dans une marque inconnue deux fois moins chère
Acheter {x} qui durera dix ans mais te plaît moyennement|Acheter {x} que tu adores sans savoir s'il durera
Vendre des objets sentimentaux pour payer {x}|Renoncer à {x} pour garder tes objets
Économiser toute l'année pour {x}|Acheter {x} maintenant et réduire tes petits plaisirs ensuite
Acheter {x} recommandé par un proche|Acheter {x} que tu préfères malgré son avis
Prendre {x} avec toutes les options|Prendre {x} en version simple et garder la différence
Acheter {x} à un ami sans garantie|Acheter {x} plus cher à un inconnu avec une garantie
Attendre une promotion incertaine pour {x}|Acheter {x} au prix actuel pour en profiter tout de suite
Choisir {x} qui s'intègre à ce que tu possèdes déjà|Choisir {x} différent et changer quelques habitudes
Raconter exactement combien tu as payé {x}|Garder pour toi le prix de {x}
`),
domain('Ton téléphone et tes secrets',['📱','🔒'],`tes messages privés~tes photos~tes recherches sur internet~tes notes personnelles~tes mails`, `
Laisser ton partenaire consulter {x}|Demander à ton partenaire de respecter la confidentialité de {x}
Montrer {x} à ton meilleur ami|Montrer {x} à ton partenaire
Sauvegarder {x} en ligne pour ne pas les perdre|Garder {x} uniquement sur ton téléphone
Supprimer {x} régulièrement|Conserver {x} pendant des années
Faire le tri dans {x} un peu chaque semaine|Garder tout {x} et ne jamais prendre le temps de trier
Donner accès à {x} à un proche en cas de problème|Garder l'accès à {x} uniquement pour toi
Effacer {x} qui concernent ton ex|Garder {x} qui concernent ton ex sans jamais les regarder
Prêter ton téléphone en laissant {x} accessibles|Verrouiller {x} avant de prêter ton téléphone
Dire à un proche qu'il apparaît dans {x}|Garder pour toi ce qui concerne ce proche dans {x}
Perdre {x} des cinq dernières années|Laisser ton partenaire voir tout {x}
Retrouver {x} d'il y a dix ans|Ne plus jamais tomber par hasard sur {x} d'il y a dix ans
Mettre {x} à l'abri même si c'est moins pratique|Accéder facilement à {x} avec moins de protection
Montrer à tes parents {x} de ton adolescence|Montrer à tes amis {x} de ton adolescence
Transférer {x} sur chaque nouveau téléphone|Profiter d'un nouveau téléphone pour repartir sans {x}
Relire ou revoir {x} quand tu as le moral bas|Éviter {x} quand tu as le moral bas
Garder {x} qui te gênent mais racontent ta vie|Effacer de {x} tout ce qui pourrait te gêner un jour
Partager {x} avec un proche qui t'aide à les ranger|Ranger seul {x} même si cela te prend des jours
Laisser {x} à ta famille après ta mort|Demander à ta famille de supprimer {x} sans les ouvrir
Payer cinq euros par mois pour conserver {x}|Trier {x} pour ne rien payer
Dire honnêtement que tu ne veux pas montrer {x}|Inventer un problème technique pour ne pas montrer {x}
`),
domain('Ce que tu partages',['📸','🙈'],`une photo de toi~une photo de couple~une vidéo de soirée~un vieux souvenir~un message personnel`, `
Publier {x} pour tous tes contacts|Partager {x} seulement avec trois proches
Demander l'avis de ton partenaire avant de publier {x}|Publier {x} selon ta propre envie
Partager {x} immédiatement|Attendre une semaine avant de partager {x}
Publier {x} sans pouvoir voir les réactions|Garder {x} privé et savoir que personne ne le verra
Retoucher {x} pour te montrer à ton avantage|Publier {x} tel quel même s'il n'est pas parfait
Accepter que ta famille partage {x}|Demander à ta famille de garder {x} privé
Envoyer {x} directement à ton meilleur ami|Mettre {x} dans le groupe de tous tes potes
Supprimer {x} après un commentaire blessant|Laisser {x} en ligne malgré le commentaire
Assumer publiquement {x} qui te fait rire|Garder {x} pour toi parce que tes collègues pourraient le voir
Préparer longtemps {x} avant de le poster|Poster {x} spontanément sans trop réfléchir
Répondre à toutes les réactions sur {x}|Partager {x} puis ne plus regarder les réactions
Garder {x} en ligne même après une rupture|Effacer {x} si la relation concernée se termine
Partager {x} avec tes proches sans légende|Accompagner {x} d'un long texte personnel
Demander à un proche de retirer {x} qui te gêne|Laisser passer le partage de {x} pour éviter une dispute
Partager {x} qui montre un moment compliqué|Partager {x} uniquement quand tout semble aller bien
Publier {x} et accepter les avis francs|Partager {x} seulement avec ceux qui seront bienveillants
Envoyer {x} à une personne sans avoir de réponse|Publier {x} dans un groupe et recevoir des réactions superficielles
Poster {x} même si ton partenaire préférerait garder ce moment privé|Garder {x} privé pour respecter son envie
Revoir {x} chaque année grâce aux rappels du téléphone|Ne jamais recevoir de rappel concernant {x}
Sauvegarder {x} sans jamais le partager|Partager {x} sans en garder une copie
`),
domain('Les corvées à la maison',['🧽','🛋️'],`le ménage~la cuisine~les courses~la lessive~la vaisselle`, `
Faire {x} tous les jours pendant vingt minutes|Consacrer une grosse partie du dimanche à faire {x}
Faire toujours {x} et ne jamais gérer les autres corvées|Alterner toutes les corvées, y compris {x}
Payer quelqu'un pour faire {x}|Faire {x} toi-même et garder l'argent pour tes loisirs
Faire {x} comme tu l'aimes mais tout seul|Partager {x} en acceptant que ce soit fait autrement
Faire {x} dès que tu rentres|Te poser d'abord et faire {x} tard le soir
Dire clairement que tu en as assez de faire {x}|Arrêter de faire {x} en attendant que les autres remarquent
Faire {x} en écoutant de la musique seul|Faire {x} à deux en discutant
Établir un planning strict pour {x}|Faire {x} selon les envies et la disponibilité de chacun
Faire {x} avant de recevoir des amis|Laisser tes amis voir comment tu vis vraiment avec {x}
Faire {x} parfaitement une fois par semaine|Faire {x} rapidement mais beaucoup plus souvent
Demander de l'aide pour {x} en donnant des consignes précises|Accepter toute aide pour {x} sans commenter la méthode
Faire {x} le samedi matin pour être tranquille ensuite|Profiter du samedi matin et garder {x} pour le dimanche soir
Refaire discrètement {x} après ton partenaire|Lui dire que le résultat de {x} ne te convient pas
Faire {x} toi-même pendant un mois|Prendre en charge toutes les autres corvées pendant un mois sauf {x}
Reporter {x} pour sortir avec tes amis|Finir {x} même si tu manques le début de la soirée
Acheter un équipement coûteux pour faciliter {x}|Continuer {x} à l'ancienne et garder l'argent
Accepter une maison moins impeccable concernant {x}|Passer plus de temps à faire {x} pour avoir le résultat voulu
Faire {x} pendant que ton partenaire se repose|Vous reposer ensemble et remettre {x} à plus tard
Préparer une liste détaillée pour {x}|Improviser {x} en acceptant quelques oublis
Recevoir des reproches sur ta façon de faire {x}|Ne plus t'occuper de {x} et perdre ton mot à dire
`),
domain('Tes sorties',['🎟️','🎶'],`une place de concert~une séance de cinéma~une soirée au théâtre~une entrée de festival~une place pour un match`, `
Réserver {x} tout seul à la meilleure date|Attendre tes amis pour réserver {x} et risquer de ne plus avoir de place
Payer {x} deux fois plus cher pour être bien placé|Prendre {x} au prix minimum en étant loin de l'action
Offrir {x} à ton partenaire sans lui demander|Laisser ton partenaire choisir {x} et perdre la surprise
Prendre {x} à côté de tes amis dans une zone moyenne|Prendre {x} seul dans la meilleure zone
Acheter {x} six mois à l'avance|Attendre la dernière minute pour acheter {x}
Prendre {x} sans remboursement à petit prix|Payer davantage pour pouvoir annuler {x}
Payer {x} pour un ami qui n'a pas les moyens|Renoncer tous les deux à {x} et faire une sortie gratuite
Choisir {x} dans un petit lieu proche|Choisir {x} dans un lieu prestigieux à deux heures de route
Acheter {x} pour quelque chose que tu connais déjà|Acheter {x} pour découvrir quelque chose d'inconnu
Prendre {x} même si tu dois travailler tôt le lendemain|Renoncer à {x} pour être reposé le lendemain
Offrir {x} à un proche qui en rêve|Garder {x} pour toi parce que tu en rêves aussi
Payer {x} et économiser sur le repas|Choisir une sortie gratuite au lieu de {x} et faire un bon restaurant
Acheter {x} même si ton ex sera présent|Éviter {x} pour ne pas tomber sur ton ex
Prendre {x} avec ton partenaire|Prendre {x} avec ton meilleur ami
Réserver {x} pour la soirée prévue malgré la pluie annoncée|Annuler {x} pour ne pas gâcher ton plaisir avec le mauvais temps
Choisir {x} pour un événement très populaire|Choisir {x} pour un événement que presque personne ne connaît
Prendre {x} même si aucun de tes proches ne veut venir|Renoncer à {x} parce que tu ne veux pas y aller seul
Garder {x} malgré une grosse dispute avec la personne qui t'accompagne|Revendre {x} et éviter la soirée ensemble
Acheter {x} sans en parler à personne|Proposer {x} dans ton groupe de potes et suivre leur avis
Préférer {x} avec une ambiance folle mais beaucoup de monde|Préférer {x} dans une ambiance calme avec beaucoup d'espace
`),
domain('Tes souvenirs',['📦','💭'],`tes photos d'enfance~tes photos de vacances~tes souvenirs de couple~tes vieux messages~tes vidéos de famille`, `
Garder {x} même si leur souvenir te rend triste|Faire le tri dans {x} pour ne garder que ce qui te fait du bien
Revoir {x} régulièrement|Ranger {x} et ne les ressortir qu'après plusieurs années
Partager {x} avec ta famille|Garder {x} dans un espace privé
Faire un album papier avec {x}|Garder {x} uniquement sous forme numérique
Ajouter des explications à {x} pour ne rien oublier|Laisser {x} dans leur forme actuelle et accepter que certains détails s'effacent
Conserver {x} dans un logement encombré|Alléger ton logement en te séparant d'une partie de {x}
Montrer {x} à ton nouveau partenaire|Garder {x} comme une partie de ta vie qui n'appartient qu'à toi
Passer une journée à trier {x} avec un proche|Trier {x} seul à ton rythme
Retrouver {x} après quinze ans sans les voir|Créer de nouveaux souvenirs sans rechercher {x}
Conserver {x} où tu n'es pas à ton avantage|Ne garder de {x} que ce dont tu es fier
Garder {x} qui concernent ton ex|Supprimer de {x} tout ce qui concerne ton ex
Léguer {x} à tes proches|Demander à tes proches de ne pas conserver {x}
Garder {x} dans leur version complète, même gênante|Modifier {x} avant de les transmettre à ta famille
Payer pour restaurer {x} dont la qualité s’est dégradée|Accepter que {x} disparaissent avec le temps
Prêter {x} à un proche sans en faire de copie|Refuser de prêter {x} par peur de les perdre
Revivre {x} lors d'une soirée nostalgie|Éviter de revoir {x} pour ne pas comparer avant et maintenant
Raconter la vraie histoire derrière {x}|Laisser tes proches garder leur jolie version de {x}
Partager {x} avec tes amis d'aujourd'hui|Revoir {x} seulement avec les personnes qui étaient là à l'époque
Classer parfaitement {x} sans jamais les regarder|Garder {x} en désordre mais les revoir souvent
Garder {x} juste pour toi pendant toute ta vie|Faire découvrir {x} à quelqu'un qui ne te connaissait pas à l'époque
`),
domain('Ponctualité et rendez-vous',['⏰','🚶'],`un dîner entre amis~un rendez-vous amoureux~un repas de famille~une sortie au cinéma~un départ en vacances`, `
Arriver vingt minutes trop tôt pour {x}|Arriver dix minutes en retard pour {x}
Prévenir franchement que tu as oublié {x}|Inventer un imprévu pour expliquer ton retard à {x}
Attendre une heure quelqu'un pour {x}|Annuler {x} après vingt minutes sans nouvelles
Confirmer {x} trois jours à l'avance|Décider de {x} le jour même
Prévoir une grande marge de temps pour {x}|Partir juste à temps pour {x} et compter sur la chance
Déplacer {x} pour arranger un proche|Maintenir {x} à l'heure choisie même s'il doit renoncer
Te préparer trop vite pour être à l'heure à {x}|Prendre ton temps et arriver en retard à {x}
Faire remarquer le retard d'un proche à {x}|Ne rien dire du retard mais moins compter sur lui pour le prochain rendez-vous
Renoncer à une autre activité pour être ponctuel à {x}|Finir ton activité et assumer ton retard à {x}
Prévenir deux heures avant que tu n'as plus envie de {x}|Te forcer à aller à {x} pour tenir ta parole
Attendre seul au lieu prévu pour {x}|Demander à l'autre de te prévenir avant de partir pour {x}
Garder {x} malgré une journée épuisante|Reporter {x} pour être vraiment disponible une autre fois
Dire dès le départ que tu quitteras tôt {x}|Partir plus tôt de {x} sans l'annoncer longtemps avant
Faire le trajet seul pour arriver à l'heure à {x}|Faire le trajet à plusieurs et arriver en retard à {x}
Annuler {x} assez tôt avec une raison très vague|Annuler {x} au dernier moment en expliquant tout honnêtement
Laisser quelqu'un gérer l'horaire de {x}|Gérer toi-même l'horaire de {x} pour éviter le stress
Prévoir {x} très tôt pour avoir le reste de la journée|Prévoir {x} tard pour ne pas te presser avant
Avoir un rappel automatique pour {x}|Te souvenir de {x} sans aucune aide
Accepter un changement d'horaire de dernière minute pour {x}|Refuser de déplacer {x} même si cela entraîne son annulation
Attendre des excuses après un oubli de {x}|Proposer un autre rendez-vous sans revenir sur l'oubli de {x}
`),
domain('À table au quotidien',['☕','🥐'],`ton petit déjeuner~ton déjeuner~ton goûter~ton repas du soir~ton brunch`, `
Préparer {x} toi-même chaque jour|Te faire servir {x} mais ne jamais choisir le menu
Prendre {x} seul au calme|Partager {x} avec du monde dans le bruit
Manger toujours la même chose pour {x}|Changer complètement ce que tu manges pour {x} chaque semaine
Préparer {x} en dix minutes avec peu de choix|Passer une heure à préparer {x} exactement comme tu l'aimes
Partager {x} avec ton partenaire sans téléphone|Prendre {x} chacun de votre côté devant ce qui vous plaît
Manger {x} tôt en ayant peu faim|Prendre {x} tard en attendant d'avoir vraiment faim
Faire un gros effort pour {x} une fois par semaine|Faire {x} simplement mais avec soin tous les jours
Inviter des amis pour {x} sans avoir tout prévu|Préparer {x} longtemps à l'avance avant d'inviter quelqu'un
Payer plus pour avoir {x} sans rien préparer|Économiser sur {x} en faisant tout toi-même
Manger {x} devant une série|Prendre {x} à table sans aucun écran
Choisir {x} selon ton envie du moment|Préparer {x} avec ce qu'il reste au frigo
Partager {x} même si tu avais très faim|Garder {x} pour toi et proposer autre chose à l'autre
Cuisiner {x} pour tout le monde puis manger seul|Laisser quelqu'un cuisiner {x} et tout ranger ensuite
Goûter quelque chose d'inconnu pour {x}|Reprendre ton plat préféré pour {x}
Prendre {x} chez tes parents chaque semaine|Prendre {x} chez toi sans obligation de visite
Préparer beaucoup trop de nourriture pour {x}|Prévoir juste assez pour {x} et risquer qu'il en manque
Mettre vingt euros de plus dans {x} et rester chez toi|Faire {x} simplement et dépenser la différence dans une sortie
Sauter une sortie pour préparer {x} tranquillement|Faire {x} à la va-vite pour ne pas rater la sortie
Passer {x} à parler de ta journée|Passer {x} sans devoir faire la conversation
Laisser ton partenaire choisir ce que vous mangez pour {x}|Choisir {x} et t'occuper aussi de toute la préparation
`),
domain('Tes petits achats plaisir',['🎁','🛍️'],`un livre~un jeu vidéo~un album~un vêtement~un objet de décoration`, `
Acheter {x} qui te plaît même si tu ne t'en sers presque pas|Renoncer à {x} parce qu'il ne te sera pas assez utile
Recevoir {x} choisi par ton partenaire|Recevoir de l'argent pour choisir {x} toi-même
Acheter {x} neuf pour te faire plaisir|Acheter {x} d'occasion pour moitié prix
Acheter {x} tout de suite|Attendre un mois pour savoir si tu as encore envie de {x}
Offrir {x} que tu adores|Offrir {x} choisi exactement selon les goûts de l'autre
Acheter {x} en souvenir d'une belle journée|Garder ton argent et ne rien ramener de cette journée
Prêter {x} à tes amis|Garder {x} pour toi afin de ne pas le perdre
Garder {x} longtemps même s'il ne te correspond plus|Revendre {x} pour financer une nouvelle envie
Acheter {x} en édition limitée|Acheter {x} en version simple et payer moins cher
Acheter {x} recommandé par tous tes amis|Acheter {x} que tu as découvert tout seul
Te faire offrir {x} sans pouvoir l'échanger|Choisir {x} toi-même en perdant l'effet de surprise
Dépenser ton dernier billet plaisir du mois dans {x}|Garder ton billet pour une sortie et renoncer à {x}
Garder {x} offert par ton ex|Te séparer de {x} même si tu l'aimes encore
Acheter {x} pour toi seul|Acheter {x} que tu pourras partager avec ton partenaire
Montrer {x} à tous tes proches après l'achat|Profiter de {x} sans en parler à personne
Acheter {x} chez un commerçant du quartier plus cher|Commander {x} en ligne au meilleur prix
Acheter {x} imparfait mais unique|Acheter {x} impeccable mais très répandu
Demander {x} comme cadeau d'anniversaire|Laisser tes proches choisir autre chose que {x}
Acheter {x} quand tu as un coup de blues|Attendre d'aller mieux avant de décider d'acheter {x}
Acheter {x} pour marquer une réussite personnelle|Fêter ta réussite avec tes proches sans acheter {x}
`),
domain('Les fêtes et la famille',['🎄','🥂'],`Noël~le Nouvel An~ton anniversaire~Pâques~la fête de la musique`, `
Passer {x} avec ta famille malgré les tensions|Passer {x} tranquillement en assumant les reproches
Choisir tes amis pour {x}|Choisir ton couple pour {x}
Organiser {x} chez toi avec toute la préparation|Te faire inviter pour {x} et suivre les habitudes des autres
Passer {x} à deux sans te justifier|Réunir tout le monde pour {x} et t'occuper de chacun
Faire un grand repas pour {x}|Faire un repas simple pour {x} et consacrer plus de temps aux discussions
Recevoir un cadeau très personnel mais raté pour {x}|Recevoir un cadeau impersonnel mais vraiment utile pour {x}
Partager {x} entre deux familles dans la même journée|Choisir une seule famille pour {x} et alterner l'année suivante
Dire longtemps à l'avance que tu seras absent pour {x}|Attendre le dernier moment pour annoncer ton absence à {x}
Dépenser beaucoup pour faire plaisir à tes proches pour {x}|Fixer un petit budget pour {x} quitte à décevoir
Garder les mêmes habitudes chaque année pour {x}|Changer complètement ta manière de passer {x}
Faire des cadeaux surprises pour {x}|Échanger des listes de souhaits pour {x}
Inviter une personne que tes proches apprécient peu pour {x}|Ne pas l'inviter pour préserver l'ambiance de {x}
Passer {x} sans faire aucune photo|Faire beaucoup de photos de {x} mais profiter moins du moment
Rester jusqu'à la fin de la fête pour {x}|Partir tôt pour {x} en sachant qu'on te le reprochera
Accueillir quelqu'un qui serait seul pour {x}|Préserver le petit cercle initialement prévu pour {x}
Préparer {x} pendant des semaines|Organiser {x} de manière improvisée
Éviter les sujets qui fâchent pendant {x}|Dire ce que tu penses pendant {x} même si le ton monte
Renoncer à {x} avec tes proches pour un beau voyage|Renoncer au voyage pour garder {x} avec tes proches
Choisir toi-même le programme de {x}|Laisser ton partenaire organiser {x} sans tout contrôler
Fêter {x} simplement le bon jour|Fêter {x} en grand mais plusieurs semaines plus tard
`),
domain('Les trajets pour tes proches',['🚗','🏡'],`chez tes parents~chez ton meilleur ami~chez ton partenaire~chez ton frère~chez ta sœur`, `
Faire deux heures de route pour une visite {x}|Rester chez toi et faire un long appel au lieu d’aller {x}
Aller {x} toutes les semaines pour une visite courte|Aller {x} une fois par mois pour y passer tout le week-end
Dormir {x} même si tu dors mal|Rentrer tard chez toi après ta visite {x}
Payer un train cher pour aller {x} sans fatigue|Prendre un trajet beaucoup moins cher mais deux fois plus long pour aller {x}
Partager les frais quand tu vas {x}|Payer tous les trajets pour avoir le plaisir d'aller {x}
Prévenir une semaine avant d'aller {x}|Faire une visite surprise {x}
Faire le détour pour aller {x} pendant tes vacances|Garder tes vacances pour toi et aller {x} une autre fois
Arriver {x} avec un repas prêt à partager|Arriver {x} les mains vides mais aider à tout préparer
Passer une journée seul {x}|Venir {x} accompagné de ton partenaire
Aller {x} même après une petite dispute|Attendre que les choses se calment avant de retourner {x}
Faire l'aller-retour {x} dans la journée|Rester dormir {x} pour éviter la route mais perdre ta soirée chez toi
Annuler un loisir pour aller {x}|Garder ton loisir et repousser ta visite {x}
Prévoir toutes tes visites {x} longtemps à l'avance|Aller {x} seulement quand tu en as vraiment envie
Aller {x} plus souvent pendant quelques mois|Participer aux frais pour recevoir au lieu de te déplacer {x}
Prendre une journée de congé pour aller {x}|Aller {x} le week-end en ayant moins de temps sur place
Passer tes vacances près de {x}|Partir loin en vacances et ne pas aller {x} pendant deux mois
Dire franchement que tu ne veux pas venir {x}|Inventer une obligation pour ne pas aller {x}
Payer 15 € de péage pour gagner une heure en allant {x}|Économiser 15 € et passer une heure de plus sur la route pour aller {x}
Inviter tes proches chez toi au lieu de te déplacer {x}|Continuer à faire toi-même tous les déplacements {x}
Raccourcir une visite {x} pour rentrer reposé|Profiter de chaque minute {x} et rentrer épuisé
`),
domain('Ton budget plaisir',['💶','☀️'],`100 €~300 €~500 €~1 000 €~2 000 €`, `
Mettre {x} de côté pour te rassurer|Dépenser {x} dans un souvenir avec tes proches
Recevoir {x} en cadeau sans message personnel|Recevoir un cadeau à cinquante euros vraiment choisi pour toi au lieu de {x}
Prêter {x} à un ami sans demander de papier|Refuser de prêter {x} sans date écrite de remboursement
Dépenser {x} pour toi sans en parler|Discuter avec ton partenaire avant de dépenser {x} pour toi
Utiliser {x} pour un seul grand plaisir|Répartir {x} sur plein de petits plaisirs pendant l'année
Garder {x} en cas de coup dur|Dépenser {x} pour améliorer ton confort tous les jours
Dépenser {x} dans un voyage|Dépenser {x} pour aménager ton logement
Payer {x} pour une expérience qui ne laisse aucun objet|Payer {x} pour un objet que tu garderas dix ans
Donner {x} à un proche qui en a besoin|Garder {x} pour un projet que tu prépares depuis longtemps
Récupérer {x} prêtés à un ami même si cela crée une dispute|Renoncer à récupérer {x} pour préserver votre amitié
Gagner {x} de plus par mois en ayant moins de temps libre|Garder ton temps libre sans les {x} supplémentaires
Accepter {x} de tes parents avec leurs conseils insistants|Refuser {x} pour rester totalement indépendant
Dépenser {x} pendant un mois de vacances|Étaler {x} sur toutes tes sorties de l'année
Dire à tes amis que tu as économisé {x}|Garder pour toi que tu as {x} de côté
Offrir une surprise à {x} à ton partenaire|Garder {x} pour choisir quelque chose ensemble
Acheter comptant avec {x} d'économies|Garder tes {x} d'économies et payer en plusieurs fois sans frais
Réserver {x} pour tes loisirs personnels|Mettre {x} dans une caisse commune avec tes proches
Prendre {x} sur ton budget plaisir pour aider ta famille|Protéger les {x} que tu avais réservés pour toi
Mettre {x} dans une grande fête d'anniversaire|Utiliser {x} pour partir quelques jours avec une seule personne
Perdre une possibilité d'économiser {x} pour garder une promesse|Changer tes plans pour économiser {x} malgré la promesse
`),
domain('Tes moments à toi',['🛋️','🎉'],`le samedi matin~le dimanche matin~le vendredi soir~le samedi soir~le dimanche soir`, `
Garder {x} pour ne voir personne|Prévoir une sortie entre amis pour {x}
Faire toutes tes corvées {x}|Te reposer {x} en sachant que les corvées attendront
Passer {x} en couple sans écran|Passer {x} chacun sur vos activités préférées
Te lever ou te coucher à heure fixe {x}|Faire complètement selon ton envie {x}
Dire à tes proches que tu veux être seul {x}|Rester disponible pour eux {x} malgré ton envie de calme
Prévoir {x} longtemps à l'avance|Attendre {x} pour décider ce que tu fais
Faire du sport {x} même si tu manques de motivation|Garder {x} pour te détendre sans objectif
Passer {x} à finir un projet personnel|Laisser ton projet de côté pour voir tes proches {x}
Prendre du temps seul chez toi {x}|Sortir seul {x} sans prévenir personne
Regarder une série connue {x}|Tester quelque chose de complètement nouveau {x}
Faire une longue promenade {x}|Recevoir des amis chez toi {x}
Couper ton téléphone pour {x}|Rester joignable pendant tout {x}
Réserver {x} à ta famille chaque semaine|Décider librement de {x} même si tu vois moins ta famille
Ranger ton logement {x} pour repartir l'esprit tranquille|Profiter de {x} et laisser le désordre pour plus tard
Choisir une activité gratuite {x}|Dépenser plus {x} pour ne rien avoir à organiser
Passer {x} à ne rien faire sans culpabiliser|Remplir {x} d'activités pour avoir le sentiment d'en profiter
Recevoir des gens {x} sans qu'ils restent longtemps|Voir une seule personne pendant tout {x}
Garder {x} toujours identique parce que tu l'aimes ainsi|Changer tes habitudes {x} chaque semaine
Annuler une invitation pour garder {x} à toi|Accepter l'invitation et remettre ton temps seul à plus tard
Partager exactement ce que tu fais {x} avec ton partenaire|Garder une partie de {x} sans avoir à tout raconter
`)
];

// The fifteen examples the user approved are included as written, first.
export const approved = [
['Partir en vacances avec tes amis sans ton couple','Partir avec ton couple sans tes amis','Tes vacances'],
['Prêter 500 € à un ami sans savoir quand il te remboursera','Refuser le prêt et risquer de le vexer','Ton entourage'],
['Dire à ton partenaire que sa tenue ne lui va pas','Le laisser sortir en disant que sa tenue est bien','La vie à deux'],
['Gagner moins et avoir tous tes vendredis libres','Gagner plus et travailler un samedi sur deux','Ton budget plaisir'],
['Héberger un ami pendant trois mois','Lui payer un mois de loyer pour garder ton intimité','Ton entourage'],
['Voir ton ex à chaque soirée entre potes','Renoncer à certaines soirées pour éviter ton ex','Les invitations'],
['Avoir une chambre séparée et bien dormir','Dormir ensemble malgré les ronflements','La vie à deux'],
['Dire à un ami que son nouveau partenaire te déplaît','Attendre qu’il te demande ton avis','Ton entourage'],
['Habiter près de tes proches dans un logement plus petit','Avoir la maison idéale à deux heures de tes proches','Chez toi'],
['Recevoir un cadeau choisi avec soin mais que tu détestes','Recevoir de l’argent sans aucun mot personnel','Tes petits achats plaisir'],
['Passer chaque Noël en famille avec ses tensions','Le passer tranquillement en assumant les reproches','Les fêtes et la famille'],
['Savoir combien gagnent tous tes amis','Que tous tes amis sachent combien tu gagnes','Ton budget plaisir'],
['Faire toutes les courses et ne jamais cuisiner','Cuisiner tous les jours sans jamais faire les courses','Les corvées à la maison'],
['Te faire poser un lapin sans explication','Recevoir un message qui dit franchement : je n’avais plus envie','Ponctualité et rendez-vous'],
['Payer chacun ce qu’il a consommé au restaurant','Diviser l’addition à égalité, même si tu as pris moins','Au restaurant']
];
