---
name: Perlo
order: 5
color: "#1F5FD6"
icon: /apps/perlo/icon.png
monogram: Pe
status: beta
platforms: [ios, android, macos, windows]
maker: Nordik App Galaxy
languages: [fr]
category: EducationalApplication
tagline:
  fr: Goniométrie sur téléphone, de la goutte au fichier de données.
  en: Goniometry on a phone, from the drop to the data file.
description:
  fr: Perlo mesure la tension de surface, l'angle de contact et l'énergie de surface à partir d'une photo ou d'une vidéo de goutte, prise avec la caméra du téléphone ou importée. Une seule application réunit la goutte posée, la goutte pendante, le plan incliné, la cinétique d'étalement et l'énergie de surface. L'aiguille visible dans l'image donne l'échelle de chaque mesure, et le contour détecté se corrige à la main au besoin. Chaque mesure est enregistrée avec ses images originales sans perte, ses métadonnées et ses résultats, puis s'exporte vers un tableur ou un script Python.
  en: Perlo measures surface tension, contact angle and surface energy from a photo or video of a drop, taken with the phone camera or imported. A single app brings together sessile drop, pendant drop, tilted plate, spreading kinetics and surface energy. The needle visible in the image sets the scale of each measurement, and the detected contour can be corrected by hand when needed. Every measurement is saved with its lossless original images, its metadata and its results, then exported to a spreadsheet or a Python script.
accounts: false
dataCollected:
  fr: []
  en: []
thirdParties: []
privacyUpdated: 2026-12-22
seoTitle:
  fr: Perlo · Application de mesure d'angle de contact et de tension de surface
  en: Perlo · Contact angle and surface tension measurement app
seoDescription:
  fr: "Angle de contact, tension de surface, énergie de surface et cinétique d'étalement mesurés au téléphone, sans compte et hors ligne. Images originales et données exportées en CSV."
  en: "Contact angle, surface tension, surface energy and spreading kinetics measured with a phone, offline and with no account. Original images and data exported as CSV."
headline:
  fr: Déposer la goutte, appuyer sur « Mesurer », retrouver l'image, le contour et les valeurs dans un même dossier.
  en: Place the drop, tap Measure, and find the image, the contour and the values in the same folder.
summary:
  fr: Perlo est une application de goniométrie pour iPhone, Android, macOS et Windows, en cours de développement. Elle mesure l'angle de contact par goutte posée et par plan incliné, la tension de surface par goutte pendante, la cinétique d'étalement d'une goutte sur un film et l'énergie de surface d'un solide. Elle fonctionne hors ligne et sans compte, et conserve chaque image originale avec ses métadonnées pour que tout résultat puisse être retracé.
  en: Perlo is a goniometry app for iPhone, Android, macOS and Windows, currently in development. It measures contact angle by sessile drop and tilted plate, surface tension by pendant drop, the spreading kinetics of a drop on a film and the surface energy of a solid. It works offline with no account, and keeps every original image with its metadata so that any result can be traced back.
facts:
  - label: { fr: Méthodes, en: Methods }
    value: { fr: "Goutte posée, goutte pendante, plan incliné, cinétique d'étalement, énergie de surface", en: "Sessile drop, pendant drop, tilted plate, spreading kinetics, surface energy" }
  - label: { fr: Ajustements, en: Fitting }
    value: { fr: "Young-Laplace, cercle et polynôme pour la goutte posée ; Young-Laplace pour la goutte pendante", en: "Young-Laplace, circle and polynomial for the sessile drop; Young-Laplace for the pendant drop" }
  - label: { fr: Énergie de surface, en: Surface energy }
    value: { fr: "OWRK (deux liquides ou plus), van Oss-Chaudhury-Good (trois ou plus), équation d'état de Neumann (un liquide)", en: "OWRK (two or more liquids), van Oss-Chaudhury-Good (three or more), Neumann equation of state (one liquid)" }
  - label: { fr: Échelle, en: Scale }
    value: { fr: "Lue sur l'aiguille visible dans l'image, à partir de son diamètre extérieur", en: "Read from the needle visible in the image, using its outer diameter" }
  - label: { fr: Cinétique, en: Kinetics }
    value: { fr: "Vidéo à 30 images par seconde, contact détecté automatiquement, courbe θ(t), angles à 1 s et à 10 s", en: "Video at 30 frames per second, contact detected automatically, θ(t) curve, angles at 1 s and 10 s" }
  - label: { fr: Données, en: Data }
    value: { fr: "Images originales TIFF sans perte avec empreinte SHA-256, métadonnées JSON, CSV avec l'unité dans chaque nom de colonne, export ZIP", en: "Lossless original TIFF images with SHA-256 hash, JSON metadata, CSV with the unit in every column name, ZIP export" }
  - label: { fr: Caméra, en: Camera }
    value: { fr: "Caméra du téléphone sur iPhone et Android, réglages verrouillés pendant la mesure ; sur ordinateur, analyse d'images importées", en: "Phone camera on iPhone and Android, with settings locked during the measurement; on a computer, analysis of imported images" }
  - label: { fr: Réseau et compte, en: Network and account }
    value: { fr: "Hors ligne, sans compte, sans statistiques d'usage", en: "Offline, no account, no usage analytics" }
  - label: { fr: Distribution, en: Distribution }
    value: { fr: "En développement ; sortie prévue sur l'App Store et Google Play", en: "In development; release planned on the App Store and Google Play" }
ogImage: { fr: /apps/perlo/og.jpg, en: /apps/perlo/en/og.jpg }
screenshots:
  - src: /apps/perlo/goutte-posee.webp
    alt: { fr: "Goutte posée : contour ajusté, angle de contact de 80,0° moyenné sur 10 images, base et volume", en: "Sessile drop: fitted contour, 80.0° contact angle averaged over 10 frames, base and volume" }
  - src: /apps/perlo/goutte-pendante.webp
    alt: { fr: "Goutte pendante : tension de surface de 72,8 mN/m, volume, nombre de Bond et rayon à l'apex", en: "Pendant drop: 72.8 mN/m surface tension, volume, Bond number and apex radius" }
  - src: /apps/perlo/plan-incline.webp
    alt: { fr: "Plan incliné : angle de glissement, angles d'avancée et de recul, hystérésis", en: "Tilted plate: sliding angle, advancing and receding angles, hysteresis" }
  - src: /apps/perlo/cinetique.webp
    alt: { fr: "Cinétique d'étalement : courbe θ(t), angle à 1 s, angle final et pente initiale", en: "Spreading kinetics: θ(t) curve, angle at 1 s, final angle and initial slope" }
  - src: /apps/perlo/energie.webp
    alt: { fr: "Énergie de surface d'un film PET par OWRK à partir de l'eau et du diiodométhane, avec export ZIP", en: "Surface energy of a PET film by OWRK from water and diiodomethane, with ZIP export" }
  - src: /apps/perlo/mesures.webp
    alt: { fr: "Liste des mesures du jour, filtrable par méthode", en: "List of the day's measurements, filterable by method" }
steps:
  - title: { fr: Choisir la méthode, en: Pick the method }
    text:
      fr: L'accueil propose les méthodes côte à côte. Le liquide, sa masse volumique et le diamètre de l'aiguille se saisissent une fois et restent en mémoire pour les mesures suivantes.
      en: The home screen lists the methods side by side. The liquid, its density and the needle diameter are entered once and remembered for the next measurements.
  - title: { fr: Mesurer, en: Measure }
    text:
      fr: Un seul bouton prend la photo ou lance la vidéo selon la méthode. La mise au point se fait en touchant la goutte, et l'interface suit l'orientation du téléphone, même à l'envers dans un support.
      en: A single button takes the photo or starts the video, depending on the method. Focus is set by tapping the drop, and the interface follows the phone's orientation, even upside down in a holder.
  - title: { fr: Lire et exporter, en: Read and export }
    text:
      fr: Le résultat s'affiche avec le contour détecté sur l'image. Chaque mesure se rouvre, se ré-analyse ou se corrige, puis part vers l'ordinateur dans une archive qui contient les originaux, le CSV et les métadonnées.
      en: The result is shown with the detected contour drawn on the image. Every measurement can be reopened, reanalysed or corrected, then sent to a computer in an archive holding the originals, the CSV and the metadata.
features:
  - icon: drop
    title: { fr: Cinq méthodes dans une application, en: Five methods in one app }
    text:
      fr: Goutte posée, goutte pendante, plan incliné, cinétique d'étalement et énergie de surface partagent le même écran de mesure et le même format de données.
      en: Sessile drop, pendant drop, tilted plate, spreading kinetics and surface energy share the same measurement screen and the same data format.
  - icon: chart
    title: { fr: Cinétique d'étalement, en: Spreading kinetics }
    text:
      fr: La vidéo démarre avant le dépôt, l'image du contact est trouvée seule et la courbe de l'angle en fonction du temps se compare d'un échantillon à l'autre, par exemple d'une crème à l'autre.
      en: Recording starts before the drop lands, the contact frame is found automatically and the angle-versus-time curve can be compared across samples, for example from one cream to another.
  - icon: layers
    title: { fr: Énergie de surface, en: Surface energy }
    text:
      fr: Les angles mesurés avec plusieurs liquides sondes se combinent en une analyse OWRK, van Oss ou Neumann. Les composantes des liquides usuels sont fournies et restent modifiables.
      en: Angles measured with several probe liquids are combined into an OWRK, van Oss or Neumann analysis. Components of common liquids are provided and can be edited.
  - icon: grid
    title: { fr: Contour corrigeable, en: Editable contour }
    text:
      fr: Le contour et la ligne de base sont détectés automatiquement. Quand une image est difficile, ils se reprennent à la main avant le calcul.
      en: The contour and the baseline are detected automatically. When an image is difficult, they can be adjusted by hand before the calculation.
  - icon: download
    title: { fr: Données traçables, en: Traceable data }
    text:
      fr: Chaque mesure est un dossier autonome. Les images ne sont jamais recompressées, chaque analyse garde ses paramètres et la version du moteur, et une bibliothèque Python lit les dossiers dans pandas.
      en: Every measurement is a self-contained folder. Images are never recompressed, every analysis keeps its parameters and the engine version, and a Python library reads the folders into pandas.
  - icon: offline
    title: { fr: Hors ligne et sans compte, en: Offline, no account }
    text:
      fr: Rien ne quitte l'appareil sans action de l'utilisateur. L'application ne demande ni licence ni connexion, et fonctionne dans un laboratoire sans réseau.
      en: Nothing leaves the device unless the user sends it. The app needs no licence and no connection, and works in a lab with no network.
audience:
  fr: [Étudiants en travaux pratiques, Enseignants de laboratoire, Formulateurs cosmétiques et pharmaceutiques, Chercheurs en science des surfaces et des interfaces]
  en: [Students in lab courses, Lab instructors, Cosmetic and pharmaceutical formulators, Surface and interface science researchers]
faq:
  - q: { fr: Quelles grandeurs Perlo mesure-t-il ?, en: What does Perlo measure? }
    a:
      fr: L'angle de contact statique (goutte posée), les angles d'avancée, de recul et de glissement (plan incliné), la tension de surface d'un liquide (goutte pendante), l'évolution de l'angle dans le temps (cinétique d'étalement) et l'énergie de surface d'un solide, avec ses composantes.
      en: Static contact angle (sessile drop), advancing, receding and sliding angles (tilted plate), liquid surface tension (pendant drop), the change in angle over time (spreading kinetics) and the surface energy of a solid, with its components.
  - q: { fr: Faut-il une calibration ?, en: Is calibration needed? }
    a:
      fr: Non, quand l'aiguille est visible dans l'image. Son diamètre extérieur, saisi une fois, donne l'échelle de chaque mesure. Sans aiguille visible, Perlo donne les angles et laisse vides les longueurs et les volumes.
      en: No, when the needle is visible in the image. Its outer diameter, entered once, sets the scale of each measurement. With no needle in view, Perlo gives the angles and leaves lengths and volumes empty.
  - q: { fr: Peut-on analyser une photo déjà prise ?, en: Can I analyse a photo taken earlier? }
    a:
      fr: Oui, pour la goutte posée et la goutte pendante. L'image importée est conservée telle quelle avec son empreinte, et l'analyse porte sur une copie distincte.
      en: Yes, for sessile and pendant drops. The imported image is kept as is with its hash, and the analysis runs on a separate copy.
  - q: { fr: Comment récupérer les données sur un ordinateur ?, en: How do I get the data onto a computer? }
    a:
      fr: Par une archive ZIP envoyée avec le partage du système ou enregistrée dans un dossier. Elle contient les images originales, un CSV d'une ligne par mesure, lisible directement dans un tableur, et le JSON complet des métadonnées.
      en: Through a ZIP archive sent with the system share sheet or saved to a folder. It holds the original images, a CSV with one row per measurement that opens directly in a spreadsheet, and the full metadata as JSON.
  - q: { fr: Les résultats ont-ils été vérifiés ?, en: Have the results been checked? }
    a:
      fr: Le moteur de l'application et son implémentation de référence en Python donnent les mêmes valeurs à 10⁻⁶ près sur des images de synthèse à vérité connue. La comparaison sur des gouttes réelles avec un goniomètre de laboratoire est en cours.
      en: The app's engine and its Python reference implementation agree to within 10⁻⁶ on synthetic images with known ground truth. Comparison on real drops against a laboratory goniometer is under way.
  - q: { fr: Perlo collecte-t-il des données ?, en: Does Perlo collect any data? }
    a:
      fr: Non. L'application fonctionne sans compte ni serveur, et les mesures restent sur l'appareil jusqu'à ce que l'utilisateur les exporte.
      en: No. The app works with no account and no server, and measurements stay on the device until the user exports them.
  - q: { fr: Quand Perlo sera-t-il disponible ?, en: When will Perlo be available? }
    a:
      fr: L'application est en développement. Elle sortira sur l'App Store et sur Google Play, après la validation des mesures sur des gouttes réelles.
      en: The app is in development. It will be released on the App Store and Google Play once the measurements have been validated on real drops.
---
