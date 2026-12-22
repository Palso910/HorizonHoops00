export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  category: string;
  body: { h?: string; p: string }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "terrains-basket-paris",
    title: "Les terrains de basket mythiques de Paris",
    excerpt: "Pigalle, République, les quais : là où le jeu se joue sans arbitre, et où les codes de la marque sont nés.",
    date: "2026-12-10",
    read: "4 min",
    category: "Terrain",
    body: [
      { p: "Il y a des terrains qui ne sont pas sur les cartes des touristes et qui comptent plus que certains musées. À Paris, le basket dehors a ses adresses : Pigalle, République, les quais, les cours d'école ouvertes le soir." },
      { h: "Pigalle, le laboratoire", p: "Sur le bitume, il n'y a pas de coach. Tu arrives, tu regardes, tu attends. Le niveau décide de qui joue. C'est une leçon de hiérarchie qui ne doit rien au diplôme, et tout au travail." },
      { h: "République, la place", p: "Un terrain au milieu de la ville, des gens qui passent, des joueurs qui restent. Le basket y devient un langage public : on s'y parle sans se connaître, on s'y jauge sans se juger." },
      { h: "Ce qu'on en garde", p: "Pas la nostalgie. La méthode : répéter, perdre, revenir. C'est exactement ce qu'on met dans nos pièces : un repère discret, un tracé de terrain, et le silence autour." },
    ],
  },
  {
    slug: "creer-design-horizon-hoops",
    title: "Comment on crée un design Horizon Hoops",
    excerpt: "Du carnet de Chartres à l'impression européenne : le chemin d'un motif, sans filtre.",
    date: "2026-12-05",
    read: "5 min",
    category: "Atelier",
    body: [
      { p: "Un design Horizon Hoops commence rarement par une idée de vêtement. Il commence par une forme : un cercle, une ligne d'horizon, un arc. Quelque chose qu'on pourrait dessiner sur un coin de cahier pendant un match." },
      { h: "1. Le dessin", p: "On travaille à Chartres, sur papier puis en vectoriel. La règle est simple : si le motif ne tient pas en une couleur et un trait, il n'est pas prêt. Le basket n'a pas besoin de décoration pour être lisible." },
      { h: "2. L'épreuve du vêtement", p: "Un motif peut être beau à plat et mauvais porté. On teste le placement : poitrine, dos, manche. On réduit, on déplace, on enlève. La plupart du travail consiste à enlever." },
      { h: "3. La fabrication", p: "Les pièces partent ensuite dans nos ateliers partenaires : Europe (Espagne, Lettonie, Royaume-Uni), Amérique du Nord ou partenaires internationaux selon la commande. On imprime ce qui est vendu, pas du stock." },
      { h: "4. Le retour", p: "Chaque drop est une répétition. On lit les retours, on garde ce qui tient, on jette le reste. Le Drop 1 ne sera pas le Drop 0 en mieux : il sera différent." },
    ],
  },
  {
    slug: "streetwear-basket-2026",
    title: "Le streetwear basket en 2026",
    excerpt: "Moins de logos, plus de matière : ce qui reste quand la hype passe.",
    date: "2026-11-28",
    read: "3 min",
    category: "Culture",
    body: [
      { p: "Le streetwear basket a longtemps vécu sur un malentendu : mettre un ballon sur un sweat suffisait. En 2026, le public a vu trop de drops, trop de logos, trop de pièces identiques. Le retour de bâton est logique." },
      { h: "La matière revient", p: "On regarde à nouveau le grammage, la coupe, la couture. Un tee épais qui tient sa forme après dix lavages vaut mieux qu'un visuel qui s'efface. C'est moins spectaculaire, c'est plus durable." },
      { h: "Le club plutôt que la foule", p: "Les marques qui tiennent ne cherchent plus à parler à tout le monde. Elles construisent un club : des drops rares, des badges, des accès, une raison de revenir. La communauté n'est pas un mot de bio, c'est une mécanique." },
      { h: "Notre position", p: "On garde trois pièces, un terrain, un accent orange. On ajoute du temps : des drops plus lents, des séries plus courtes, des gens qui se reconnaissent. Beyond the Court, mais sans quitter le sol." },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
