// English text on the site -> its translations, in this order.
// Track and set titles, "Grooving my way forward" and "Becoming (a)live" stay English on purpose.
export const ORDER = ["nl", "de", "es", "pt", "it", "fr", "pl"];
// The languages that are on the site. The others are translated and ready: to switch one on,
// add it here, add its two links in index.html (hreflang and language menu) and in llms.txt,
// and a flag in Media/site/flag-xx.svg, then build.
export const ACTIVE = ["nl", "de", "es", "fr", "it"];

export const TEXT = {
  // --- page info (Google, link previews)
  "Steve 2day | Musician, producer, DJ": ["Steve 2day | Muzikant, producer, DJ", "Steve 2day | Musiker, Producer, DJ", "Steve 2day | Músico, productor, DJ", "Steve 2day | Músico, produtor, DJ", "Steve 2day | Musicista, producer, DJ", "Steve 2day | Musicien, producteur, DJ", "Steve 2day | Muzyk, producent, DJ"],
  "Steve 2day is where live musicianship, production and DJing come together. Groove that moves: original music, live experimentation and DJ sets.": [
    "Bij Steve 2day komen live muziek maken, produceren en draaien samen. Groove die beweegt: eigen muziek, live-experimenten en DJ-sets.",
    "Bei Steve 2day kommen Livemusik, Produktion und DJing zusammen. Groove, der bewegt: eigene Musik, Live-Experimente und DJ-Sets.",
    "En Steve 2day se unen la música en directo, la producción y el DJing. Groove que mueve: música propia, experimentos en directo y DJ sets.",
    "Em Steve 2day encontram-se a música ao vivo, a produção e o DJing. Groove que move: música própria, experiências ao vivo e DJ sets.",
    "In Steve 2day si incontrano musica dal vivo, produzione e DJing. Groove che muove: musica originale, esperimenti dal vivo e DJ set.",
    "Chez Steve 2day, le jeu live, la production et le mix se rejoignent. Un groove qui fait bouger : musique originale, expériences live et DJ sets.", "Steve 2day łączy granie na żywo, produkcję i DJ-ing. Groove, który porusza: własna muzyka, eksperymenty na żywo i sety DJ-skie."],
  "Groove that moves: original music, live experimentation and DJ sets.": ["Groove die beweegt: eigen muziek, live-experimenten en DJ-sets.", "Groove, der bewegt: eigene Musik, Live-Experimente und DJ-Sets.", "Groove que mueve: música propia, experimentos en directo y DJ sets.", "Groove que move: música própria, experiências ao vivo e DJ sets.", "Groove che muove: musica originale, esperimenti dal vivo e DJ set.", "Un groove qui fait bouger : musique originale, expériences live et DJ sets.", "Groove, który porusza: własna muzyka, eksperymenty na żywo i sety DJ-skie."],
  "Steve 2day behind the decks": ["Steve 2day achter de decks", "Steve 2day an den Decks", "Steve 2day a los platos", "Steve 2day nos decks", "Steve 2day alla console", "Steve 2day aux platines", "Steve 2day za deckami"],

  // --- menus
  "Skip to content": ["Naar de inhoud", "Zum Inhalt", "Ir al contenido", "Ir para o conteúdo", "Vai al contenuto", "Aller au contenu", "Przejdź do treści"],
  "Steve 2day, home": ["Steve 2day, home", "Steve 2day, Startseite", "Steve 2day, inicio", "Steve 2day, início", "Steve 2day, home", "Steve 2day, accueil", "Steve 2day, strona główna"],
  "Main": ["Hoofdmenu", "Hauptmenü", "Principal", "Principal", "Principale", "Principal", "Menu główne"],
  "Language": ["Taal", "Sprache", "Idioma", "Idioma", "Lingua", "Langue", "Język"],
  "Home": ["Home", "Home", "Inicio", "Início", "Home", "Accueil", "Start"],
  "Story": ["Verhaal", "Story", "Historia", "História", "Storia", "Histoire", "Historia"],
  "Music": ["Muziek", "Musik", "Música", "Música", "Musica", "Musique", "Muzyka"],
  "Sets": ["Sets", "Sets", "Sets", "Sets", "Set", "Sets", "Sety"],
  "Live": ["Live", "Live", "Live", "Live", "Live", "Live", "Live"],
  "Read it all": ["Lees alles", "Alles lesen", "Leer todo", "Ler tudo", "Leggi tutto", "Tout lire", "Czytaj całość"],
  "Read my words": ["Lees mijn woorden", "Lies meine Worte", "Lee mis palabras", "Lê as minhas palavras", "Leggi le mie parole", "Lire mes mots", "Przeczytaj moje słowa"],
  "Words": ["Woorden", "Worte", "Palabras", "Palavras", "Parole", "Mots", "Słowa"],
  "Connect": ["Contact", "Kontakt", "Contacto", "Contacto", "Contatti", "Contact", "Kontakt"],
  "Sections": ["Onderdelen", "Abschnitte", "Secciones", "Secções", "Sezioni", "Sections", "Sekcje"],
  "Footer": ["Voettekst", "Fußzeile", "Pie de página", "Rodapé", "Piè di pagina", "Pied de page", "Stopka"],
  "Follow Steve 2day": ["Volg Steve 2day", "Folge Steve 2day", "Sigue a Steve 2day", "Segue Steve 2day", "Segui Steve 2day", "Suivre Steve 2day", "Obserwuj Steve 2day"],
  "Steve 2day elsewhere": ["Steve 2day op andere plekken", "Steve 2day anderswo", "Steve 2day en otros sitios", "Steve 2day noutros sítios", "Steve 2day altrove", "Steve 2day ailleurs", "Steve 2day w innych miejscach"],
  "Beats &amp; Stories, my label": ["Beats &amp; Stories, mijn label", "Beats &amp; Stories, mein Label", "Beats &amp; Stories, mi sello", "Beats &amp; Stories, a minha editora", "Beats &amp; Stories, la mia etichetta", "Beats &amp; Stories, mon label", "Beats &amp; Stories, mój label"],
  "Beats &amp; Stories label": ["Label Beats &amp; Stories", "Label Beats &amp; Stories", "Sello Beats &amp; Stories", "Editora Beats &amp; Stories", "Etichetta Beats &amp; Stories", "Label Beats &amp; Stories", "Label Beats &amp; Stories"],
  "Steve 2day, back to top": ["Steve 2day, terug naar boven", "Steve 2day, nach oben", "Steve 2day, volver arriba", "Steve 2day, voltar ao topo", "Steve 2day, torna su", "Steve 2day, retour en haut", "Steve 2day, wróć na górę"],

  // --- home
  "Musician": ["Muzikant", "Musiker", "Músico", "Músico", "Musicista", "Musicien", "Muzyk"],
  "Producer": ["Producer", "Producer", "Productor", "Produtor", "Producer", "Producteur", "Producent"],
  "Listen": ["Luister", "Anhören", "Escuchar", "Ouvir", "Ascolta", "Écouter", "Słuchaj"],
  "discover the story": ["ontdek het verhaal", "entdecke die Story", "descubre la historia", "descobre a história", "scopri la storia", "découvrir l’histoire", "poznaj historię"],

  // --- story
  "The story": ["Het verhaal", "Die Story", "La historia", "A história", "La storia", "L’histoire", "Historia"],
  "Steve 2day in the studio": ["Steve 2day in de studio", "Steve 2day im Studio", "Steve 2day en el estudio", "Steve 2day no estúdio", "Steve 2day in studio", "Steve 2day en studio", "Steve 2day w studiu"],
  "Steve 2day is where live musicianship, production and DJing come together. Rooted in pop, but addicted to groove, each set, track and experiment is part of an evolving sound shaped by rhythm, movement and storytelling.": [
    "Bij Steve 2day komen live muziek maken, produceren en draaien samen. Geworteld in pop, maar verslaafd aan groove. Elke set, elke track en elk experiment hoort bij een sound die blijft groeien, gevormd door ritme, beweging en verhalen.",
    "Bei Steve 2day kommen Livemusik, Produktion und DJing zusammen. Die Wurzeln liegen im Pop, die Sucht heißt Groove. Jedes Set, jeder Track und jedes Experiment gehört zu einem Sound, der sich weiterentwickelt, geprägt von Rhythmus, Bewegung und Geschichten.",
    "En Steve 2day se unen la música en directo, la producción y el DJing. Con raíces en el pop, pero con adicción al groove. Cada set, cada track y cada experimento forma parte de un sonido que evoluciona, hecho de ritmo, movimiento e historias.",
    "Em Steve 2day encontram-se a música ao vivo, a produção e o DJing. As raízes estão na pop, mas o vício é o groove. Cada set, cada faixa e cada experiência faz parte de um som em evolução, feito de ritmo, movimento e histórias.",
    "In Steve 2day si incontrano musica dal vivo, produzione e DJing. Le radici sono nel pop, la dipendenza è il groove. Ogni set, ogni traccia e ogni esperimento fa parte di un suono in evoluzione, fatto di ritmo, movimento e storie.",
    "Chez Steve 2day, le jeu live, la production et le mix se rejoignent. Les racines sont pop, mais l’addiction, c’est le groove. Chaque set, chaque morceau et chaque expérience fait partie d’un son qui évolue, façonné par le rythme, le mouvement et les histoires.", "Steve 2day łączy granie na żywo, produkcję i DJ-ing. Korzenie są w popie, ale uzależnieniem jest groove. Każdy set, każdy utwór i każdy eksperyment to część brzmienia, które wciąż się rozwija, a tworzą je rytm, ruch i opowieść."],
  "From original productions and hybrid live performance to DJ sets, the goal is to keep developing the sound beyond the booth and into something more physical, personal and alive.": [
    "Van eigen producties en hybride live-optredens tot DJ-sets: het doel is om de sound verder te brengen dan de DJ-booth, naar iets dat fysieker, persoonlijker en levendiger is.",
    "Von eigenen Produktionen über hybride Live-Auftritte bis zu DJ-Sets: Das Ziel ist, den Sound über die Booth hinaus weiterzuentwickeln, zu etwas Körperlicherem, Persönlicherem und Lebendigerem.",
    "De las producciones propias y el directo híbrido a los DJ sets: la meta es llevar el sonido más allá de la cabina, hacia algo más físico, más personal y más vivo.",
    "Das produções próprias e do live híbrido aos DJ sets: o objetivo é levar o som para além da cabine, para algo mais físico, mais pessoal e mais vivo.",
    "Dalle produzioni originali e dal live ibrido ai DJ set: l’obiettivo è portare il suono oltre la console, verso qualcosa di più fisico, personale e vivo.",
    "Des productions originales et du live hybride aux DJ sets, le but est d’emmener le son au-delà de la cabine, vers quelque chose de plus physique, plus personnel et plus vivant.", "Od własnych produkcji i hybrydowych występów na żywo po sety DJ-skie: celem jest wyprowadzić to brzmienie poza DJ-kę, w stronę czegoś bardziej fizycznego, osobistego i żywego."],
  "Quote": ["Citaat", "Zitat", "Cita", "Citação", "Citazione", "Citation", "Cytat"],

  // --- the sound
  "The sound": ["De sound", "Der Sound", "El sonido", "O som", "Il suono", "Le son", "Brzmienie"],
  "Three sides of the same sound. Original productions, DJ sets and live experimentation.": ["Drie kanten van dezelfde sound. Eigen producties, DJ-sets en live-experimenten.", "Drei Seiten desselben Sounds. Eigene Produktionen, DJ-Sets und Live-Experimente.", "Tres caras del mismo sonido. Producciones propias, DJ sets y experimentos en directo.", "Três lados do mesmo som. Produções próprias, DJ sets e experiências ao vivo.", "Tre lati dello stesso suono. Produzioni originali, DJ set ed esperimenti dal vivo.", "Trois facettes d’un même son. Productions originales, DJ sets et expériences live.", "Trzy strony tego samego brzmienia. Własne produkcje, sety DJ-skie i eksperymenty na żywo."],
  "DJ sets": ["DJ-sets", "DJ-Sets", "DJ sets", "DJ sets", "DJ set", "DJ sets", "Sety DJ"],
  "Original music": ["Eigen muziek", "Eigene Musik", "Música propia", "Música própria", "Musica originale", "Musique originale", "Własna muzyka"],
  "Groove techno with rap, UK garage, pop and poetry in it. Made in one room, played in many.": ["Groove techno met rap, UK garage, pop en poëzie erin. Gemaakt in één kamer, gedraaid in vele.", "Groove Techno mit Rap, UK Garage, Pop und Poesie. In einem Raum gemacht, in vielen gespielt.", "Groove techno con rap, UK garage, pop y poesía. Hecho en una habitación, pinchado en muchas.", "Groove techno com rap, UK garage, pop e poesia. Feito numa só sala, tocado em muitas.", "Groove techno con dentro rap, UK garage, pop e poesia. Fatto in una stanza, suonato in tante.", "De la groove techno avec du rap, du UK garage, de la pop et de la poésie. Faite dans une seule pièce, jouée dans beaucoup d’autres.", "Groove techno z domieszką rapu, UK garage, popu i poezji. Powstało w jednym pokoju, gra w wielu."],
  "Extended version": ["Extended versie", "Extended Version", "Versión extendida", "Versão longa", "Versione extended", "Version longue", "Wersja extended"],
  "with PresidentBrie": ["met PresidentBrie", "mit PresidentBrie", "con PresidentBrie", "com PresidentBrie", "con PresidentBrie", "avec PresidentBrie", "z PresidentBrie"],
  "Instrumental": ["Instrumentaal", "Instrumental", "Instrumental", "Instrumental", "Strumentale", "Instrumental", "Wersja instrumentalna"],
  "Play the music here": ["Speel de muziek hier af", "Musik hier abspielen", "Escucha la música aquí", "Ouve a música aqui", "Ascolta la musica qui", "Écouter la musique ici", "Posłuchaj muzyki tutaj"],
  "Loads the Spotify player": ["Laadt de Spotify-speler", "Lädt den Spotify-Player", "Carga el reproductor de Spotify", "Carrega o leitor do Spotify", "Carica il player di Spotify", "Charge le lecteur Spotify", "Ładuje odtwarzacz Spotify"],
  "Featured track": ["Uitgelichte track", "Ausgewählter Track", "Track destacado", "Faixa em destaque", "Traccia in evidenza", "Morceau à la une", "Wyróżniony utwór"],
  "Steve 2day on Spotify": ["Steve 2day op Spotify", "Steve 2day auf Spotify", "Steve 2day en Spotify", "Steve 2day no Spotify", "Steve 2day su Spotify", "Steve 2day sur Spotify", "Steve 2day na Spotify"],
  "Steve 2day on SoundCloud": ["Steve 2day op SoundCloud", "Steve 2day auf SoundCloud", "Steve 2day en SoundCloud", "Steve 2day no SoundCloud", "Steve 2day su SoundCloud", "Steve 2day sur SoundCloud", "Steve 2day na SoundCloud"],
  "Steve 2day on YouTube": ["Steve 2day op YouTube", "Steve 2day auf YouTube", "Steve 2day en YouTube", "Steve 2day no YouTube", "Steve 2day su YouTube", "Steve 2day sur YouTube", "Steve 2day na YouTube"],

  // --- DJ sets
  "UK garage shuffle in, groove techno out. Built to keep a room moving.": ["UK garage-shuffle erin, groove techno eruit. Gemaakt om een zaal in beweging te houden.", "UK-Garage-Shuffle rein, Groove Techno raus. Gebaut, um einen Raum in Bewegung zu halten.", "Entra shuffle de UK garage, sale groove techno. Hecho para que la sala no pare de moverse.", "Entra shuffle de UK garage, sai groove techno. Feito para manter a pista em movimento.", "Entra lo shuffle UK garage, esce groove techno. Fatto per tenere la sala in movimento.", "Du shuffle UK garage à l’entrée, de la groove techno à la sortie. Conçu pour faire bouger la salle.", "Na wejściu shuffle z UK garage, na wyjściu groove techno. Zrobione po to, żeby sala nie przestawała się ruszać."],
  "Latest sets": ["Nieuwste sets", "Neueste Sets", "Últimos sets", "Últimos sets", "Ultimi set", "Derniers sets", "Najnowsze sety"],
  "Studio session": ["Studiosessie", "Studio-Session", "Sesión de estudio", "Sessão de estúdio", "Sessione in studio", "Session studio", "Sesja w studiu"],
  "Outdoor session": ["Buitensessie", "Outdoor-Session", "Sesión al aire libre", "Sessão ao ar livre", "Sessione all’aperto", "Session en plein air", "Sesja w plenerze"],
  "Experiment": ["Experiment", "Experiment", "Experimento", "Experiência", "Esperimento", "Expérience", "Eksperyment"],
  "Bunker set": ["Bunkerset", "Bunker-Set", "Set en el búnker", "Set no bunker", "Set nel bunker", "Set dans le bunker", "Set w bunkrze"],
  "Two DJs, one set of decks, over an hour of groove techno. Recorded in a hidden bunker in the Netherlands.": ["Twee DJ’s, één set decks, ruim een uur groove techno. Opgenomen in een verborgen bunker in Nederland.", "Zwei DJs, ein Paar Decks, über eine Stunde Groove Techno. Aufgenommen in einem versteckten Bunker in den Niederlanden.", "Dos DJs, un solo equipo, más de una hora de groove techno. Grabado en un búnker escondido en los Países Bajos.", "Dois DJs, um só par de decks, mais de uma hora de groove techno. Gravado num bunker escondido nos Países Baixos.", "Due DJ, una sola console, più di un’ora di groove techno. Registrato in un bunker nascosto nei Paesi Bassi.", "Deux DJs, une seule paire de platines, plus d’une heure de groove techno. Enregistré dans un bunker caché aux Pays-Bas.", "Dwóch DJ-ów, jeden zestaw decków, ponad godzina groove techno. Nagrane w ukrytym bunkrze w Holandii."],
  "No tracklist, no plan. One camera on the decks, following wherever the groove goes.": ["Geen tracklist, geen plan. Eén camera op de decks, en volgen waar de groove heen gaat.", "Keine Tracklist, kein Plan. Eine Kamera auf den Decks, immer dem Groove nach.", "Sin tracklist, sin plan. Una cámara sobre los platos, siguiendo al groove adonde vaya.", "Sem tracklist, sem plano. Uma câmara nos decks, a seguir o groove para onde ele for.", "Niente tracklist, niente piano. Una camera sulla console, seguendo il groove ovunque vada.", "Pas de tracklist, pas de plan. Une caméra sur les platines, à suivre le groove où qu’il aille.", "Bez tracklisty, bez planu. Jedna kamera na decki i podążanie za groove’em."],
  "A spontaneous groove techno session to close out September, picking tracks on the fly.": ["Een spontane groove techno-sessie om september af te sluiten, tracks gekozen op het moment zelf.", "Eine spontane Groove-Techno-Session zum Abschluss des Septembers, Tracks aus dem Moment heraus gewählt.", "Una sesión espontánea de groove techno para cerrar septiembre, eligiendo los tracks sobre la marcha.", "Uma sessão espontânea de groove techno para fechar setembro, com as faixas escolhidas no momento.", "Una sessione groove techno spontanea per chiudere settembre, scegliendo le tracce al momento.", "Une session groove techno spontanée pour finir septembre, avec des morceaux choisis sur le moment.", "Spontaniczna sesja groove techno na koniec września, utwory wybierane na bieżąco."],
  "A basketball court in Arnhem after dark. No club, no stage, just concrete, streetlights and groove.": ["Een basketbalveld in Arnhem, na zonsondergang. Geen club, geen podium, alleen beton, straatlantaarns en groove.", "Ein Basketballplatz in Arnheim nach Einbruch der Dunkelheit. Kein Club, keine Bühne, nur Beton, Straßenlaternen und Groove.", "Una cancha de baloncesto en Arnhem, de noche. Sin club, sin escenario, solo cemento, farolas y groove.", "Um campo de basquetebol em Arnhem, à noite. Sem discoteca, sem palco, só betão, candeeiros e groove.", "Un campo da basket ad Arnhem, di notte. Niente club, niente palco, solo cemento, lampioni e groove.", "Un terrain de basket à Arnhem, à la nuit tombée. Pas de club, pas de scène, juste du béton, des lampadaires et du groove.", "Boisko do koszykówki w Arnhem po zmroku. Bez klubu, bez sceny, tylko beton, latarnie i groove."],
  "First time playing four decks on a two-deck system. Trial and error, inspired by Berlin’s underground.": ["Voor het eerst vier decks op een systeem met twee decks. Vallen en opstaan, geïnspireerd door de underground van Berlijn.", "Zum ersten Mal vier Decks auf einem System mit zwei Decks. Ausprobieren und scheitern, inspiriert von Berlins Underground.", "Primera vez con cuatro decks en un equipo de dos. Prueba y error, con inspiración del underground de Berlín.", "Primeira vez com quatro decks num sistema de dois. Tentativa e erro, com inspiração no underground de Berlim.", "Prima volta con quattro deck su un sistema a due. Prove ed errori, con l’underground di Berlino come ispirazione.", "Première fois avec quatre decks sur un système à deux. Des essais, des erreurs, et l’underground berlinois comme inspiration.", "Pierwszy raz na czterech deckach w systemie na dwa. Metodą prób i błędów, z inspiracją berlińskim undergroundem."],
  "A slot opened up at the last minute, so I stepped into the bunker myself.": ["Er kwam op het laatste moment een plek vrij, dus ging ik zelf de bunker in.", "Kurzfristig wurde ein Slot frei, also bin ich selbst in den Bunker gegangen.", "A última hora quedó un hueco libre, así que me metí yo en el búnker.", "Abriu uma vaga à última hora, por isso quem entrou no bunker fui eu.", "All’ultimo minuto si è liberato uno slot, così nel bunker ci sono entrato io.", "Un créneau s’est libéré à la dernière minute, alors c’est moi qui suis descendu dans le bunker.", "W ostatniej chwili zwolniło się miejsce, więc do bunkra wszedłem ja."],
  "Watch on YouTube": ["Bekijk op YouTube", "Auf YouTube ansehen", "Ver en YouTube", "Ver no YouTube", "Guarda su YouTube", "Voir sur YouTube", "Zobacz na YouTube"],
  "Listen on SoundCloud": ["Luister op SoundCloud", "Auf SoundCloud hören", "Escuchar en SoundCloud", "Ouvir no SoundCloud", "Ascolta su SoundCloud", "Écouter sur SoundCloud", "Posłuchaj na SoundCloud"],
  "Play the sets here": ["Speel de sets hier af", "Sets hier abspielen", "Escucha los sets aquí", "Ouve os sets aqui", "Ascolta i set qui", "Écouter les sets ici", "Posłuchaj setów tutaj"],
  "Loads the SoundCloud player": ["Laadt de SoundCloud-speler", "Lädt den SoundCloud-Player", "Carga el reproductor de SoundCloud", "Carrega o leitor do SoundCloud", "Carica il player di SoundCloud", "Charge le lecteur SoundCloud", "Ładuje odtwarzacz SoundCloud"],
  "All sets on SoundCloud": ["Alle sets op SoundCloud", "Alle Sets auf SoundCloud", "Todos los sets en SoundCloud", "Todos os sets no SoundCloud", "Tutti i set su SoundCloud", "Tous les sets sur SoundCloud", "Wszystkie sety na SoundCloud"],

  // --- live
  "Pads, loops and a kit. Taking the sound beyond the booth and into something more physical.": ["Pads, loops en een drumstel. De sound voorbij de DJ-booth, naar iets fysiekers.", "Pads, Loops und ein Drumkit. Der Sound verlässt die Booth und wird körperlicher.", "Pads, loops y una batería. El sonido sale de la cabina y se vuelve más físico.", "Pads, loops e uma bateria. O som sai da cabine e fica mais físico.", "Pad, loop e una batteria. Il suono esce dalla console e diventa più fisico.", "Des pads, des boucles et une batterie. Le son sort de la cabine et devient plus physique.", "Pady, pętle i perkusja. Brzmienie wychodzi poza DJ-kę i staje się bardziej fizyczne."],
  "Steve 2day playing bass guitar in his studio, with a drum kit behind him": ["Steve 2day speelt basgitaar in de studio, met een drumstel op de achtergrond", "Steve 2day spielt Bass im Studio, im Hintergrund ein Drumkit", "Steve 2day toca el bajo en su estudio, con una batería detrás", "Steve 2day toca baixo no estúdio, com uma bateria ao fundo", "Steve 2day suona il basso in studio, con una batteria sullo sfondo", "Steve 2day joue de la basse dans son studio, une batterie en arrière-plan", "Steve 2day gra na basie w studiu, w tle perkusja"],
  "Follow it on YouTube": ["Volg het op YouTube", "Auf YouTube verfolgen", "Síguelo en YouTube", "Acompanha no YouTube", "Seguilo su YouTube", "À suivre sur YouTube", "Śledź na YouTube"],

  // --- connect
  "Music, performances, updates and bookings. Follow the journey, listen to the music or get in touch.": ["Muziek, optredens, updates en boekingen. Volg de reis, luister naar de muziek of neem contact op.", "Musik, Auftritte, Updates und Bookings. Begleite die Reise, hör die Musik oder melde dich.", "Música, actuaciones, novedades y contrataciones. Sigue el camino, escucha la música o escríbeme.", "Música, atuações, novidades e bookings. Acompanha o percurso, ouve a música ou fala comigo.", "Musica, esibizioni, novità e booking. Segui il percorso, ascolta la musica o scrivimi.", "Musique, concerts, actualités et bookings. Suis l’aventure, écoute la musique ou écris-moi.", "Muzyka, występy, nowości i bookingi. Śledź tę drogę, posłuchaj muzyki albo napisz."],
  "Watch projects": ["Bekijk projecten", "Projekte ansehen", "Ver proyectos", "Ver projetos", "Guarda i progetti", "Voir les projets", "Zobacz projekty"],
  "Follow the story": ["Volg het verhaal", "Folge der Story", "Sigue la historia", "Segue a história", "Segui la storia", "Suivre l’histoire", "Śledź historię"],
  "Watch the clips": ["Bekijk de clips", "Clips ansehen", "Ver los clips", "Ver os clips", "Guarda le clip", "Voir les clips", "Zobacz klipy"],
  "Label": ["Label", "Label", "Sello", "Editora", "Etichetta", "Label", "Label"],
  "Book Steve 2day": ["Boek Steve 2day", "Steve 2day buchen", "Contrata a Steve 2day", "Contrata Steve 2day", "Prenota Steve 2day", "Booker Steve 2day", "Zabookuj Steve 2day"],
  "Bookings &amp; contact, get in touch": ["Boekingen &amp; contact, stuur een bericht", "Booking &amp; Kontakt, schreib mir", "Contratación y contacto, escríbeme", "Bookings e contacto, escreve-me", "Booking e contatti, scrivimi", "Booking et contact, écris-moi", "Booking i kontakt, napisz do mnie"],
  "Join the list": ["Kom op de lijst", "Komm auf die Liste", "Apúntate a la lista", "Entra na lista", "Entra nella lista", "Rejoins la liste", "Dołącz do listy"],
  "New music, sets and gigs. No spam.": ["Nieuwe muziek, sets en gigs. Geen spam.", "Neue Musik, Sets und Gigs. Kein Spam.", "Música nueva, sets y fechas. Sin spam.", "Música nova, sets e datas. Sem spam.", "Nuova musica, set e date. Niente spam.", "Nouvelle musique, sets et dates. Pas de spam.", "Nowa muzyka, sety i koncerty. Bez spamu."],
  "Email address": ["E-mailadres", "E-Mail-Adresse", "Correo electrónico", "Endereço de e-mail", "Indirizzo email", "Adresse e-mail", "Adres e-mail"],
  "you@example.com": ["jij@voorbeeld.nl", "du@beispiel.de", "tu@ejemplo.com", "tu@exemplo.pt", "tu@esempio.it", "toi@exemple.fr", "ty@przyklad.pl"],
  "Join": ["Meld aan", "Eintragen", "Unirme", "Entrar", "Iscriviti", "S’inscrire", "Dołącz"],
  "let’s play like there is no tomorrow": ["laten we spelen alsof er geen morgen is", "lass uns spielen, als gäbe es kein Morgen", "toquemos como si no hubiera un mañana", "vamos tocar como se não houvesse amanhã", "suoniamo come se non ci fosse un domani", "jouons comme s’il n’y avait pas de lendemain", "grajmy, jakby jutra miało nie być"],
};

// Pieces with tags inside, replaced as a whole.
export const HTML = {
  'I <span class="quote-key">create</span> to find out.': ['Ik <span class="quote-key">creëer</span> om het te ontdekken.', 'Ich <span class="quote-key">erschaffe</span>, um es herauszufinden.', '<span class="quote-key">Creo</span> para descubrir.', '<span class="quote-key">Crio</span> para descobrir.', '<span class="quote-key">Creo</span> per scoprire.', 'Je <span class="quote-key">crée</span> pour découvrir.', '<span class="quote-key">Tworzę</span>, żeby odkrywać.'],
  'Still making. Still <span class="quote-key">learning</span>.': ['Nog steeds aan het maken. Nog steeds aan het <span class="quote-key">leren</span>.', 'Immer noch am Machen. Immer noch am <span class="quote-key">Lernen</span>.', 'Sigo creando. Sigo <span class="quote-key">aprendiendo</span>.', 'Continuo a criar. Continuo a <span class="quote-key">aprender</span>.', 'Continuo a creare. Continuo a <span class="quote-key">imparare</span>.', 'Je crée encore. J’<span class="quote-key">apprends</span> encore.', 'Wciąż tworzę. Wciąż się <span class="quote-key">uczę</span>.'],
  '<span class="tab-long">Original </span>music': ['<span class="tab-long">Eigen </span>muziek', '<span class="tab-long">Eigene </span>Musik', 'Música<span class="tab-long"> propia</span>', 'Música<span class="tab-long"> própria</span>', 'Musica<span class="tab-long"> originale</span>', 'Musique<span class="tab-long"> originale</span>', '<span class="tab-long">Własna </span>muzyka'],
};

// Text that main.js puts on the page. "Play " and "Pause " come before a title.
export const SCRIPT = {
  "Open menu": ["Menu openen", "Menü öffnen", "Abrir menú", "Abrir menu", "Apri menu", "Ouvrir le menu", "Otwórz menu"],
  "Close menu": ["Menu sluiten", "Menü schließen", "Cerrar menú", "Fechar menu", "Chiudi menu", "Fermer le menu", "Zamknij menu"],
  "Sound on": ["Geluid aan", "Sound an", "Sonido on", "Som on", "Audio on", "Son on", "Dźwięk wł."],
  "Sound off": ["Geluid uit", "Sound aus", "Sonido off", "Som off", "Audio off", "Son off", "Dźwięk wył."],
  "Play": ["Afspelen", "Abspielen", "Reproducir", "Tocar", "Riproduci", "Lire", "Odtwórz"],
  "Pause": ["Pauzeren", "Pausieren", "Pausar", "Pausar", "Pausa", "Pause", "Pauza"],
  "Play ": ["Speel af: ", "Abspielen: ", "Reproducir: ", "Tocar: ", "Riproduci: ", "Lire : ", "Odtwórz: "],
  "Pause ": ["Pauzeer: ", "Pausieren: ", "Pausar: ", "Pausar: ", "Pausa: ", "Pause : ", "Pauza: "],
  "Cover of ": ["Cover van ", "Cover von ", "Portada de ", "Capa de ", "Copertina di ", "Pochette de ", "Okładka: "],
  "Now playing": ["Nu te horen", "Läuft gerade", "Sonando ahora", "A tocar agora", "In riproduzione", "En cours", "Teraz gra"],
  "Loading the sets…": ["Sets worden geladen…", "Sets werden geladen…", "Cargando los sets…", "A carregar os sets…", "Caricamento dei set…", "Chargement des sets…", "Ładowanie setów…"],
  "Previous set": ["Vorige set", "Vorheriges Set", "Set anterior", "Set anterior", "Set precedente", "Set précédent", "Poprzedni set"],
  "Next set": ["Volgende set", "Nächstes Set", "Set siguiente", "Set seguinte", "Set successivo", "Set suivant", "Następny set"],
  "Position": ["Positie", "Position", "Posición", "Posição", "Posizione", "Position", "Pozycja"],
  "The player did not load. Listen on SoundCloud instead.": ["De speler is niet geladen. Luister op SoundCloud.", "Der Player wurde nicht geladen. Hör auf SoundCloud weiter.", "El reproductor no se ha cargado. Escúchalo en SoundCloud.", "O leitor não carregou. Ouve no SoundCloud.", "Il player non si è caricato. Ascolta su SoundCloud.", "Le lecteur ne s’est pas chargé. Écoute sur SoundCloud.", "Odtwarzacz się nie załadował. Posłuchaj na SoundCloud."],
  "Please enter a valid email address.": ["Vul een geldig e-mailadres in.", "Bitte gib eine gültige E-Mail-Adresse ein.", "Escribe un correo electrónico válido.", "Escreve um e-mail válido.", "Inserisci un indirizzo email valido.", "Entre une adresse e-mail valide.", "Wpisz poprawny adres e-mail."],
  "Thanks! The list opens soon. Until then, follow along on Instagram.": ["Bedankt! De lijst opent binnenkort. Volg me tot die tijd op Instagram.", "Danke! Die Liste startet bald. Bis dahin: folge mir auf Instagram.", "¡Gracias! La lista se abre pronto. Mientras tanto, sígueme en Instagram.", "Obrigado! A lista abre em breve. Até lá, segue-me no Instagram.", "Grazie! La lista apre presto. Nel frattempo, seguimi su Instagram.", "Merci ! La liste ouvre bientôt. D’ici là, suis-moi sur Instagram.", "Dzięki! Lista rusza wkrótce. Do tego czasu śledź mnie na Instagramie."],
};

export const MONTHS = {
  nl: "jan feb mrt apr mei jun jul aug sep okt nov dec", de: "Jan. Feb. März Apr. Mai Juni Juli Aug. Sep. Okt. Nov. Dez.",
  es: "ene feb mar abr may jun jul ago sep oct nov dic", pt: "jan fev mar abr mai jun jul ago set out nov dez",
  it: "gen feb mar apr mag giu lug ago set ott nov dic", fr: "janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.",
  pl: "sty lut mar kwi maj cze lip sie wrz paź lis gru",
};
export const HOUR = { nl: "uur", de: "Std.", es: "h", pt: "h", it: "h", fr: "h", pl: "godz." };

// Names and codes that are the same in every language.
export const SAME = /^(DJ|Steve|2day|Steve 2day.*|PresidentBrie.*|Beats &amp; Stories|&copy; Beats &amp; Stories|Spotify|SoundCloud|YouTube|Instagram|TikTok|Grooving my way forward|Becoming \(a\)live|Give Me Some Claps|Ocean Breath|City Skyline|September, part \d+|Midnight Court|4 deck mode|Shelter Sessions #\d+|\d+ min|[\d:|↗]+|EN|English|Nederlands|Deutsch|Español|Português|Italiano|Français|Polski)$/;
