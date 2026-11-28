import { AnalyzedBookDraft, Book } from '../types/book';

export const SIDEBAR_GENRES: string[] = [
  'Biographies and memoirs',
  'Computers and internet',
  'Science fiction and fantasy',
  'Early childhood',
  'Education',
  'Books in English',
  'Graphic novels',
  'Fiction and literature',
  'Young adult',
  'Religion and spirituality',
  'Romance',
  'Non-fiction',
  'Health, mind and body',
  'Thrillers and mysteries',
  'Travel and adventure',
];

export const COVER_SILENT_PATIENT =
  '/src/assets/images/cover_silent_patient_1795868437210.jpg';
export const COVER_DYSTOPIA_1984 =
  '/src/assets/images/cover_dystopia_1984_1795868437066.jpg';
export const COVER_DUNE_SCIFI =
  '/src/assets/images/cover_dune_scifi_1795868436481.jpg';
export const COVER_NAME_ROSE =
  '/src/assets/images/cover_name_rose_1795868438325.jpg';

export const DEFAULT_ANALYZED_DRAFT: AnalyzedBookDraft = {
  title: 'The Silent Patient',
  author: 'Alex Michaelides',
  genre: 'Psychological thriller',
  genreCategory: 'Thrillers and mysteries',
  publishedYear: 2019,
  aiSummary:
    "La vita di Alicia Berenson sembra perfetta fino alla sera in cui spara cinque colpi al marito e non pronuncia più una sola parola. Lo psicoterapeuta criminale Theo Faber diventa ossessionato dall'idea di spezzare il suo silenzio e scoprire la verità dietro l'omicidio.",
  tags: ['Thriller', 'Mystery', 'Suspense'],
  coverUrl: COVER_SILENT_PATIENT,
  coverTone: '#253D47',
  isbn: '9781250301697',
  recommendations: [
    {
      title: 'Gone Girl',
      author: 'Gillian Flynn',
      reason:
        'Narrazione inaffidabile e colpi di scena psicologici taglienti dentro un matrimonio in frantumi.',
    },
    {
      title: 'The Maidens',
      author: 'Alex Michaelides',
      reason:
        'Gli stessi suggestivi richiami alla mitologia greca e la stessa cupa tensione terapeutica ossessiva.',
    },
    {
      title: 'The Woman in the Window',
      author: 'A. J. Finn',
      reason:
        'Suspense claustrofobica incentrata su isolamento, vuoti di memoria e una rivelazione sconvolgente.',
    },
  ],
};

export const INITIAL_BOOKS: Book[] = [
  // WISHLIST (14 books matching the wireframe screenshots)
  {
    id: 'w-1',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopia',
    genreCategory: 'Fiction and literature',
    publishedYear: 1949,
    aiSummary:
      'In totalitarian Oceania, Winston Smith works at the Ministry of Truth rewriting history while secretly longing for rebellion. His forbidden love affair with Julia draws the lethal gaze of Big Brother and the Thought Police.',
    tags: ['Dystopia', 'Surveillance', 'Classic'],
    coverUrl: COVER_DYSTOPIA_1984,
    coverTone: '#6B2D26',
    shelf: 'wishlist',
    status: 'processed',
    isbn: '9780451524935',
    createdAt: '2026-11-10T10:00:00Z',
    recommendations: [
      {
        title: 'Brave New World',
        author: 'Aldous Huxley',
        reason:
          'Explores state control through engineered pleasure rather than overt fear.',
      },
      {
        title: 'Fahrenheit 451',
        author: 'Ray Bradbury',
        reason:
          'Focuses on censorship, memory erasure, and quiet intellectual resistance.',
      },
      {
        title: 'Animal Farm',
        author: 'George Orwell',
        reason:
          'Orwell’s sharp political allegory on how revolutions corrupt into tyranny.',
      },
    ],
  },
  {
    id: 'w-2',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science fiction',
    genreCategory: 'Science fiction and fantasy',
    publishedYear: 1965,
    aiSummary:
      'Young Paul Atreides travels with his noble family to the desert planet Arrakis, the sole source of the universe’s most precious spice. Betrayed by rival houses, Paul must survive the harsh sands and embrace a prophetic destiny among the Fremen.',
    tags: ['Sci-Fi', 'Politics', 'Ecology'],
    coverUrl: COVER_DUNE_SCIFI,
    coverTone: '#8A4E24',
    shelf: 'wishlist',
    status: 'processed',
    isbn: '9780441172719',
    createdAt: '2026-11-10T10:05:00Z',
    recommendations: [
      {
        title: 'Foundation',
        author: 'Isaac Asimov',
        reason:
          'Galactic-scale political intrigue and sweeping historical foresight.',
      },
      {
        title: 'Hyperion',
        author: 'Dan Simmons',
        reason:
          'Dense world-building blending myth, pilgrimage, and deep sci-fi mystery.',
      },
      {
        title: 'Dune Messiah',
        author: 'Frank Herbert',
        reason:
          'Direct continuation unpacking the unintended consequences of Paul’s rise.',
      },
    ],
  },
  {
    id: 'w-3',
    title: 'The Hobbit',
    author: 'J. R. R. Tolkien',
    genre: 'Fantasy',
    genreCategory: 'Science fiction and fantasy',
    publishedYear: 1937,
    aiSummary:
      'Comfort-loving Bilbo Baggins is swept out of his quiet Shire home by the wizard Gandalf and thirteen dwarves on a quest to reclaim treasure guarded by the dragon Smaug. Along the journey, Bilbo discovers unexpected courage and a mysterious golden ring.',
    tags: ['Fantasy', 'Quest', 'Adventure'],
    coverTone: '#2E473B',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:10:00Z',
    recommendations: [
      {
        title: 'The Fellowship of the Ring',
        author: 'J. R. R. Tolkien',
        reason:
          'Expands Bilbo’s fateful discovery into an epic struggle across Middle-earth.',
      },
      {
        title: 'A Wizard of Earthsea',
        author: 'Ursula K. Le Guin',
        reason:
          'Lyrical coming-of-age fantasy grounded in wisdom, balance, and myth.',
      },
      {
        title: 'The Neverending Story',
        author: 'Michael Ende',
        reason:
          'Whimsical yet philosophical journey through an endangered realm of imagination.',
      },
    ],
  },
  {
    id: 'w-4',
    title: 'The Name of the Rose',
    author: 'Umberto Eco',
    genre: 'Historical mystery',
    genreCategory: 'Thrillers and mysteries',
    publishedYear: 1980,
    aiSummary:
      'In 1327, Franciscan friar William of Baskerville arrives at an isolated Italian abbey to investigate a series of bizarre monastic deaths. Armed with logic and observation, he navigates a labyrinthine library guarding forbidden knowledge.',
    tags: ['Mystery', 'Medieval', 'Semiotics'],
    coverUrl: COVER_NAME_ROSE,
    coverTone: '#4C1D24',
    shelf: 'wishlist',
    status: 'processed',
    isbn: '9780156001311',
    createdAt: '2026-11-10T10:15:00Z',
    recommendations: [
      {
        title: 'Foucault’s Pendulum',
        author: 'Umberto Eco',
        reason:
          'Eco’s erudite labyrinth of secret societies, manuscripts, and obsession.',
      },
      {
        title: 'The Shadow of the Wind',
        author: 'Carlos Ruiz Zafón',
        reason:
          'Atmospheric literary mystery anchored around a hidden library of forgotten books.',
      },
      {
        title: 'The Club Dumas',
        author: 'Arturo Pérez-Reverte',
        reason:
          'Bibliophilic detective thriller blending rare books with historical intrigue.',
      },
    ],
  },
  {
    id: 'w-5',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    genreCategory: 'Romance',
    publishedYear: 1813,
    aiSummary:
      'Sharp-witted Elizabeth Bennet navigates Regency society’s pressures around marriage, class, and family reputation. Her initial disdain for the aloof Mr. Darcy gradually transforms as both confront their own pride and blind spots.',
    tags: ['Romance', 'Satire', 'Classic'],
    coverTone: '#5C4B51',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:20:00Z',
    recommendations: [
      {
        title: 'Sense and Sensibility',
        author: 'Jane Austen',
        reason:
          'Witty sisterhood drama balancing emotional passion with social restraint.',
      },
      {
        title: 'Jane Eyre',
        author: 'Charlotte Brontë',
        reason:
          'Fiercely independent heroine demanding emotional equality and integrity.',
      },
      {
        title: 'Emma',
        author: 'Jane Austen',
        reason:
          'Sparkling social comedy about misread intentions and unexpected affection.',
      },
    ],
  },
  {
    id: 'w-6',
    title: 'Dracula',
    author: 'Bram Stoker',
    genre: 'Horror',
    genreCategory: 'Fiction and literature',
    publishedYear: 1897,
    aiSummary:
      'Told through diaries, letters, and ship logs, solicitor Jonathan Harker’s business visit to Transylvania unravels into a nightmare. When Count Dracula arrives in London, Van Helsing leads a desperate band to stop his contagion.',
    tags: ['Gothic', 'Horror', 'Epistolary'],
    coverTone: '#2A2226',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:25:00Z',
    recommendations: [
      {
        title: 'Frankenstein',
        author: 'Mary Shelley',
        reason:
          'Foundational Gothic epistolary novel exploring ambition and monstrosity.',
      },
      {
        title: 'Carmilla',
        author: 'Sheridan Le Fanu',
        reason:
          'Atmospheric Victorian vampire novella that directly inspired Stoker.',
      },
      {
        title: 'The Historian',
        author: 'Elizabeth Kostova',
        reason:
          'Modern literary quest tracing Dracula’s shadow through European archives.',
      },
    ],
  },
  {
    id: 'w-7',
    title: 'The Odyssey',
    author: 'Homer',
    genre: 'Epic poetry',
    genreCategory: 'Fiction and literature',
    publishedYear: -700,
    aiSummary:
      'After the fall of Troy, resourceful King Odysseus endures ten perilous years trying to return home to Ithaca. Facing sirens, cyclopes, and divine wrath, he relies on cunning to reunite with Penelope and Telemachus.',
    tags: ['Mythology', 'Epic', 'Adventure'],
    coverTone: '#334657',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:30:00Z',
    recommendations: [
      {
        title: 'The Iliad',
        author: 'Homer',
        reason:
          'The sweeping Trojan War prequel that sets Odysseus’s long voyage in motion.',
      },
      {
        title: 'Circe',
        author: 'Madeline Miller',
        reason:
          'Intimate modern retelling centered on the island witch Odysseus encounters.',
      },
      {
        title: 'The Aeneid',
        author: 'Virgil',
        reason:
          'Classical Mediterranean epic following another survivor searching for home.',
      },
    ],
  },
  {
    id: 'w-8',
    title: 'If This Is a Man',
    author: 'Primo Levi',
    genre: 'Memoir',
    genreCategory: 'Biographies and memoirs',
    publishedYear: 1947,
    aiSummary:
      'Chemist Primo Levi recounts his eleven months imprisoned in Auschwitz with crystalline lucidity and moral precision. Rather than sensationalizing horror, he examines how dignity, language, and memory endure under extreme dehumanization.',
    tags: ['Memoir', 'History', 'Testimony'],
    coverTone: '#3F4245',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:35:00Z',
    recommendations: [
      {
        title: 'The Truce',
        author: 'Primo Levi',
        reason:
          'Levi’s poignant account of the chaotic journey home after liberation.',
      },
      {
        title: 'Man’s Search for Meaning',
        author: 'Viktor E. Frankl',
        reason:
          'Psychological reflection on purpose and inner survival inside the camps.',
      },
      {
        title: 'Night',
        author: 'Elie Wiesel',
        reason:
          'Spare, devastating firsthand testimony of faith and endurance.',
      },
    ],
  },
  {
    id: 'w-9',
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    genre: 'Popular science',
    genreCategory: 'Non-fiction',
    publishedYear: 1976,
    aiSummary:
      'Dawkins reframes Darwinian evolution around the gene—not the individual or species—as the primary unit of natural selection. Along the way, he illuminates animal altruism, game theory, and coins the concept of the cultural "meme".',
    tags: ['Biology', 'Evolution', 'Science'],
    coverTone: '#2E4057',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:40:00Z',
    recommendations: [
      {
        title: 'The Blind Watchmaker',
        author: 'Richard Dawkins',
        reason:
          'Clear visual breakdown of how cumulative selection builds complexity.',
      },
      {
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        reason:
          'Applies evolutionary and cultural lenses to the arc of human history.',
      },
      {
        title: 'The Gene: An Intimate History',
        author: 'Siddhartha Mukherjee',
        reason:
          'Compelling narrative history of genetics from Mendel to modern editing.',
      },
    ],
  },
  {
    id: 'w-10',
    title: 'Treasure Island',
    author: 'R. L. Stevenson',
    genre: 'Adventure',
    genreCategory: 'Travel and adventure',
    publishedYear: 1883,
    aiSummary:
      'Young Jim Hawkins discovers a faded pirate map in his family’s inn and boards the Hispaniola to hunt for Captain Flint’s buried gold. Soon the charismatic one-legged cook Long John Silver reveals his mutinous plans.',
    tags: ['Adventure', 'Pirates', 'Classic'],
    coverTone: '#4A3B2C',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:45:00Z',
    recommendations: [
      {
        title: 'Kidnapped',
        author: 'R. L. Stevenson',
        reason:
          'Brisk Scottish Highland adventure with another morally ambiguous companion.',
      },
      {
        title: 'Robinson Crusoe',
        author: 'Daniel Defoe',
        reason:
          'Iconic maritime survival tale of resourcefulness on a remote island.',
      },
      {
        title: 'The Count of Monte Cristo',
        author: 'Alexandre Dumas',
        reason:
          'Grand swashbuckling saga anchored by hidden treasure and long reckoning.',
      },
    ],
  },
  {
    id: 'w-11',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    genre: 'Philosophical tale',
    genreCategory: 'Books in English',
    publishedYear: 1943,
    aiSummary:
      'Stranded in the Sahara, a pilot meets a young prince who has traveled from a tiny asteroid tending a single proud rose. Through encounters with absurd grown-ups and a wise fox, the story meditates on love, loss, and seeing with the heart.',
    tags: ['Philosophy', 'Fable', 'Poetic'],
    coverTone: '#394D5C',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:50:00Z',
    recommendations: [
      {
        title: 'Jonathan Livingston Seagull',
        author: 'Richard Bach',
        reason:
          'Short allegorical fable celebrating freedom, mastery, and inner vision.',
      },
      {
        title: 'Siddhartha',
        author: 'Hermann Hesse',
        reason:
          'Gentle spiritual journey exploring wisdom through direct experience.',
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        reason:
          'Desert parable about listening to one’s personal legend and wonder.',
      },
    ],
  },
  {
    id: 'w-12',
    title: 'The Art of War',
    author: 'Sun Tzu',
    genre: 'Strategy',
    genreCategory: 'Education',
    publishedYear: -500,
    aiSummary:
      'An ancient Chinese military treatise distilling conflict into thirteen concise chapters on preparation, terrain, deception, and timing. Its core ideal—winning without fighting—has made it a foundational text in leadership and strategy.',
    tags: ['Strategy', 'Philosophy', 'Leadership'],
    coverTone: '#45342E',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T10:55:00Z',
    recommendations: [
      {
        title: 'The Book of Five Rings',
        author: 'Miyamoto Musashi',
        reason:
          'Master swordsman’s distilled philosophy of discipline and adaptability.',
      },
      {
        title: 'Meditations',
        author: 'Marcus Aurelius',
        reason:
          'Private reflections on calm command, duty, and clarity under pressure.',
      },
      {
        title: 'The Prince',
        author: 'Niccolò Machiavelli',
        reason:
          'Unsentimental political realism analyzing power and statecraft.',
      },
    ],
  },
  {
    id: 'w-13',
    title: 'Leaves of Grass',
    author: 'Walt Whitman',
    genre: 'Poetry',
    genreCategory: 'Fiction and literature',
    publishedYear: 1855,
    aiSummary:
      'Whitman’s lifelong, continuously revised poetry collection breaks free of rigid meter to sing of democracy, nature, the body, and the American landscape. Anchored by "Song of Myself," its expansive free verse celebrates human kinship.',
    tags: ['Poetry', 'Transcendentalism', 'Classic'],
    coverTone: '#384A3A',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T11:00:00Z',
    recommendations: [
      {
        title: 'Walden',
        author: 'Henry David Thoreau',
        reason:
          'Sister transcendentalist meditation on simplicity and the living earth.',
      },
      {
        title: 'Collected Poems',
        author: 'Emily Dickinson',
        reason:
          'Whitman’s brilliant contemporary counterpoint—compressed where he is vast.',
      },
      {
        title: 'Devotions',
        author: 'Mary Oliver',
        reason:
          'Modern nature-attuned verse sharing Whitman’s reverence for everyday awe.',
      },
    ],
  },
  {
    id: 'w-14',
    title: "Zeno's Conscience",
    author: 'Italo Svevo',
    genre: 'Psychological fiction',
    genreCategory: 'Fiction and literature',
    publishedYear: 1923,
    aiSummary:
      'Prompted by his psychoanalyst, Trieste businessman Zeno Cosini writes an ironic confession covering his smoking habit, marriage, and business misadventures. Every page reveals how self-deception and humor entangle human memory.',
    tags: ['Psychoanalysis', 'Irony', 'Modernism'],
    coverTone: '#49423B',
    shelf: 'wishlist',
    status: 'processed',
    createdAt: '2026-11-10T11:05:00Z',
    recommendations: [
      {
        title: 'The Late Mattia Pascal',
        author: 'Luigi Pirandello',
        reason:
          'Italian modernist exploration of identity, chance, and reinvention.',
      },
      {
        title: 'Notes from Underground',
        author: 'Fyodor Dostoevsky',
        reason:
          'Sharp, self-contradictory psychological monologue of an unreliable narrator.',
      },
      {
        title: 'A Man Without Qualities',
        author: 'Robert Musil',
        reason:
          'Witty Central European portrait of modern introspection and doubt.',
      },
    ],
  },

  // READ (9 books matching the sidebar Read count "9")
  {
    id: 'r-1',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-improvement',
    genreCategory: 'Health, mind and body',
    publishedYear: 2018,
    aiSummary:
      'James Clear demonstrates how tiny, 1% daily adjustments compound into remarkable long-term outcomes. Using cue, craving, response, and reward loops, the book offers a practical framework for building resilient habits.',
    userReview:
      'Actionable structure—habit stacking worked immediately for my evening reading routine.',
    tags: ['Habits', 'Productivity', 'Psychology'],
    coverTone: '#2E3B4E',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-10-12T09:00:00Z',
    recommendations: [
      {
        title: 'Deep Work',
        author: 'Cal Newport',
        reason:
          'Complements habit design with concrete rules for distraction-free focus.',
      },
      {
        title: 'The Power of Habit',
        author: 'Charles Duhigg',
        reason:
          'Deeper neuroscience and case studies behind behavioral loops.',
      },
      {
        title: 'Essentialism',
        author: 'Greg McKeown',
        reason:
          'Helps decide which few pursuits deserve your daily habit energy.',
      },
    ],
  },
  {
    id: 'r-2',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    genre: 'Software architecture',
    genreCategory: 'Computers and internet',
    publishedYear: 2017,
    aiSummary:
      'Kleppmann breaks down the core trade-offs behind modern databases, distributed consensus, replication, and stream processing. Rather than chasing frameworks, it teaches enduring mental models for reliable, scalable systems.',
    userReview:
      'Essential reference for understanding Postgres transactions, replication, and event pipelines.',
    tags: ['Databases', 'Distributed', 'Engineering'],
    coverTone: '#5A2E2E',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-10-15T14:20:00Z',
    recommendations: [
      {
        title: 'Database Internals',
        author: 'Alex Petrov',
        reason:
          'Zooms directly into B-trees, LSM storage engines, and consensus protocols.',
      },
      {
        title: 'Clean Architecture',
        author: 'Robert C. Martin',
        reason:
          'Focuses on maintainable application boundaries and dependency inversion.',
      },
      {
        title: 'The Pragmatic Programmer',
        author: 'David Thomas & Andrew Hunt',
        reason:
          'Timeless engineering craft and pragmatic system thinking.',
      },
    ],
  },
  {
    id: 'r-3',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    genre: 'Historical mystery',
    genreCategory: 'Thrillers and mysteries',
    publishedYear: 2001,
    aiSummary:
      'In post-war Barcelona, young Daniel Sempere is led by his father to the secret Cemetery of Forgotten Books and chooses a single novel by Julián Carax. His curiosity soon entangles him in a dark mystery where someone is burning every remaining copy of Carax’s work.',
    tags: ['Mystery', 'Barcelona', 'Literary'],
    coverTone: '#3B2F2F',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-10-19T18:45:00Z',
    recommendations: [
      {
        title: 'The Name of the Rose',
        author: 'Umberto Eco',
        reason:
          'Atmospheric literary mystery centered around forbidden archives and lost manuscripts.',
      },
      {
        title: 'The Angel’s Game',
        author: 'Carlos Ruiz Zafón',
        reason:
          'Gothic prequel returning to Barcelona’s Cemetery of Forgotten Books.',
      },
      {
        title: 'The Thirteenth Tale',
        author: 'Diane Setterfield',
        reason:
          'Lush bibliophilic mystery steeped in family secrets and storytelling.',
      },
    ],
  },
  {
    id: 'r-4',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    genre: 'Science fiction',
    genreCategory: 'Science fiction and fantasy',
    publishedYear: 2021,
    aiSummary:
      'Ryland Grace wakes alone aboard a spacecraft light-years from Earth with fragmented memories and an extinction-level mission. Armed with improvised physics and an unexpected alien ally, he races to save Earth’s dimming sun.',
    tags: ['Sci-Fi', 'Space', 'Survival'],
    coverTone: '#3B4252',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-10-22T20:10:00Z',
    recommendations: [
      {
        title: 'The Martian',
        author: 'Andy Weir',
        reason:
          'Same upbeat engineering problem-solving under impossible survival odds.',
      },
      {
        title: 'Children of Time',
        author: 'Adrian Tchaikovsky',
        reason:
          'Fascinating first-contact science fiction built on non-human intelligence.',
      },
      {
        title: 'Dark Matter',
        author: 'Blake Crouch',
        reason:
          'Fast-paced science thriller anchored in a physicist’s desperate journey home.',
      },
    ],
  },
  {
    id: 'r-5',
    title: 'Maus',
    author: 'Art Spiegelman',
    genre: 'Graphic memoir',
    genreCategory: 'Graphic novels',
    publishedYear: 1986,
    aiSummary:
      'Spiegelman interviews his father Vladek about surviving the Holocaust, portraying Jews as mice and Nazis as cats in stark black-and-white ink. The graphic novel balances historical trauma with the prickly intimacy of father-son memory.',
    tags: ['Graphic Novel', 'Memoir', 'History'],
    coverTone: '#2B2B2B',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-10-28T11:30:00Z',
    recommendations: [
      {
        title: 'Persepolis',
        author: 'Marjane Satrapi',
        reason:
          'Stark monochrome graphic memoir witnessing political upheaval through childhood eyes.',
      },
      {
        title: 'Fun Home',
        author: 'Alison Bechdel',
        reason:
          'Literary illustrated memoir unpacking family secrets and memory.',
      },
      {
        title: 'Watchmen',
        author: 'Alan Moore',
        reason:
          'Landmark graphic novel demonstrating the medium’s structural depth.',
      },
    ],
  },
  {
    id: 'r-6',
    title: 'The Hunger Games',
    author: 'Suzanne Collins',
    genre: 'Young adult',
    genreCategory: 'Young adult',
    publishedYear: 2008,
    aiSummary:
      'In dystopian Panem, sixteen-year-old Katniss Everdeen volunteers in her sister’s place for a televised fight to the death. To survive the Capitol’s arena, she must outmaneuver both ruthless tributes and manipulative media narratives.',
    tags: ['YA', 'Dystopia', 'Survival'],
    coverTone: '#4A3728',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-11-01T16:00:00Z',
    recommendations: [
      {
        title: 'Divergent',
        author: 'Veronica Roth',
        reason:
          'High-stakes young adult rebellion inside a strictly divided society.',
      },
      {
        title: 'Red Rising',
        author: 'Pierce Brown',
        reason:
          'Escalates arena survival into sweeping class warfare across Mars.',
      },
      {
        title: 'The Maze Runner',
        author: 'James Dashner',
        reason:
          'Fast-paced survival mystery testing loyalty under relentless pressure.',
      },
    ],
  },
  {
    id: 'r-7',
    title: 'Siddhartha',
    author: 'Hermann Hesse',
    genre: 'Spiritual fiction',
    genreCategory: 'Religion and spirituality',
    publishedYear: 1922,
    aiSummary:
      'Leaving his Brahmin privilege behind, young Siddhartha wanders ancient India through asceticism, wealth, and heartbreak in search of enlightenment. Ultimately, a quiet river teaches him the unity of time and experience.',
    tags: ['Spirituality', 'Philosophy', 'Classic'],
    coverTone: '#3A4A43',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-11-03T13:15:00Z',
    recommendations: [
      {
        title: 'Demian',
        author: 'Hermann Hesse',
        reason:
          'Explores inner awakening and breaking free from conventional expectations.',
      },
      {
        title: 'The Prophet',
        author: 'Kahlil Gibran',
        reason:
          'Lyrical poetic essays on love, work, sorrow, and self-knowledge.',
      },
      {
        title: 'Zen and the Art of Motorcycle Maintenance',
        author: 'Robert M. Pirsig',
        reason:
          'Philosophical road journey probing quality, craftsmanship, and mindfulness.',
      },
    ],
  },
  {
    id: 'r-8',
    title: 'The Very Hungry Caterpillar',
    author: 'Eric Carle',
    genre: 'Picture book',
    genreCategory: 'Early childhood',
    publishedYear: 1969,
    aiSummary:
      'A tiny caterpillar hatches on a sunny Sunday morning and eats its way through fruits and treats across the week. After resting inside a cocoon, it emerges transformed into a vibrant butterfly.',
    tags: ['Children', 'Illustrated', 'Classic'],
    coverTone: '#395A3F',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-11-05T08:40:00Z',
    recommendations: [
      {
        title: 'Where the Wild Things Are',
        author: 'Maurice Sendak',
        reason:
          'Beloved illustrated classic celebrating childhood imagination and return.',
      },
      {
        title: 'Goodnight Moon',
        author: 'Margaret Wise Brown',
        reason:
          'Soothing rhythmic bedtime picture book with gentle visual detail.',
      },
      {
        title: 'The Gruffalo',
        author: 'Julia Donaldson',
        reason:
          'Clever rhyming woodland tale prized for read-aloud rhythm.',
      },
    ],
  },
  {
    id: 'r-9',
    title: 'Educated',
    author: 'Tara Westover',
    genre: 'Memoir',
    genreCategory: 'Biographies and memoirs',
    publishedYear: 2018,
    aiSummary:
      'Raised off the grid in rural Idaho without formal schooling or medical records, Tara Westover teaches herself enough mathematics and grammar to enter college. Her memoir traces the fierce tension between family loyalty and self-invention.',
    tags: ['Memoir', 'Education', 'Resilience'],
    coverTone: '#403B4A',
    shelf: 'read',
    status: 'processed',
    createdAt: '2026-11-08T19:00:00Z',
    recommendations: [
      {
        title: 'The Glass Castle',
        author: 'Jeannette Walls',
        reason:
          'Unflinching memoir of growing up inside an unconventional, turbulent family.',
      },
      {
        title: 'Becoming',
        author: 'Michelle Obama',
        reason:
          'Reflective personal narrative centered on education, voice, and resilience.',
      },
      {
        title: 'Hillbilly Elegy',
        author: 'J. D. Vance',
        reason:
          'Personal lens on upward mobility, family roots, and identity.',
      },
    ],
  },
];

const CURATED_KNOWLEDGE_BASE: Record<string, AnalyzedBookDraft> = {
  'the silent patient': DEFAULT_ANALYZED_DRAFT,
  'gone girl': {
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    genre: 'Psychological thriller',
    genreCategory: 'Thrillers and mysteries',
    publishedYear: 2012,
    aiSummary:
      'Nel giorno del quinto anniversario di matrimonio, Amy Dunne scompare dalla sua casa in Missouri, lasciando dietro di sé una scia di indizi criptici e crescenti sospetti mediatici sul marito Nick. Due punti di vista svelano lentamente una agghiacciante guerra di manipolazioni.',
    tags: ['Thriller', 'Mystery', 'Suspense'],
    coverTone: '#2E3A46',
    recommendations: [
      {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        reason:
          'Costruisce un colpo di scena sbalorditivo con una tensione psicologica da manuale clinico.',
      },
      {
        title: 'Sharp Objects',
        author: 'Gillian Flynn',
        reason:
          'Il cupo esordio di Flynn, tra traumi familiari e segreti di provincia.',
      },
      {
        title: 'The Girl on the Train',
        author: 'Paula Hawkins',
        reason:
          'Memoria frammentata e testimoni inaffidabili attorno a una scomparsa in periferia.',
      },
    ],
  },
  'the maidens': {
    title: 'The Maidens',
    author: 'Alex Michaelides',
    genre: 'Dark academia thriller',
    genreCategory: 'Thrillers and mysteries',
    publishedYear: 2021,
    aiSummary:
      'Ancora in lutto, la terapeuta di gruppo Mariana Andros si reca all’Università di Cambridge dopo l’omicidio di un’amica della nipote. Si convince che un carismatico professore di tragedia greca e la sua società segreta di studentesse custodiscano la chiave del mistero.',
    tags: ['Thriller', 'Dark Academia', 'Mystery'],
    coverTone: '#313F4A',
    recommendations: [
      {
        title: 'The Secret History',
        author: 'Donna Tartt',
        reason:
          'Il romanzo dark academia per eccellenza, un omicidio intriso di ossessione per la Grecia classica.',
      },
      {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        reason:
          'Condivide lo stesso sguardo psichiatrico e la stessa struttura di colpi di scena a incastro.',
      },
      {
        title: 'Ninth House',
        author: 'Leigh Bardugo',
        reason:
          'Cupo giallo universitario intrecciato alle società segrete d’élite.',
      },
    ],
  },
  'the woman in the window': {
    title: 'The Woman in the Window',
    author: 'A. J. Finn',
    genre: 'Domestic thriller',
    genreCategory: 'Thrillers and mysteries',
    publishedYear: 2018,
    aiSummary:
      'La psicologa infantile agorafobica Anna Fox passa le giornate a osservare i vicini di Manhattan dalla finestra. Una notte assiste a un atto di violenza nella casa di fronte, ma le dicono che la donna che ha visto non esiste.',
    tags: ['Suspense', 'Thriller', 'Mystery'],
    coverTone: '#3A3242',
    recommendations: [
      {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        reason:
          'Una protagonista psicologa intrappolata in una verità inaffidabile.',
      },
      {
        title: 'Behind Closed Doors',
        author: 'B. A. Paris',
        reason:
          'Tensione claustrofobica nascosta dietro una facciata domestica idealizzata.',
      },
      {
        title: 'Before I Go to Sleep',
        author: 'S. J. Watson',
        reason:
          'Thriller sulla perdita di memoria in cui ogni indizio appare pericolosamente incerto.',
      },
    ],
  },
  'sapiens': {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'Anthropology & History',
    genreCategory: 'Non-fiction',
    publishedYear: 2011,
    aiSummary:
      'Harari ripercorre la storia dell’Homo sapiens, dai gruppi di raccoglitori dell’Africa orientale alle rivoluzioni cognitiva, agricola e scientifica che hanno trasformato il pianeta. Sostiene che miti condivisi come il denaro, le nazioni e le leggi abbiano reso possibile la cooperazione umana su larga scala.',
    tags: ['History', 'Anthropology', 'Non-fiction'],
    coverTone: '#523C2D',
    recommendations: [
      {
        title: 'Guns, Germs, and Steel',
        author: 'Jared Diamond',
        reason:
          'Analizza come geografia ed ecologia abbiano determinato i diversi destini delle civiltà.',
      },
      {
        title: 'The Selfish Gene',
        author: 'Richard Dawkins',
        reason:
          'Esplora le radici biologiche della cooperazione e della trasmissione culturale.',
      },
      {
        title: 'Homo Deus',
        author: 'Yuval Noah Harari',
        reason:
          'Il seguito di Harari, proiettato nel futuro tra biotecnologie e intelligenza artificiale.',
      },
    ],
  },
};

const TONES = ['#2C3E4A', '#4B3A2F', '#384A3E', '#48384A', '#3D4249', '#573632'];

function pickTone(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return TONES[Math.abs(hash) % TONES.length];
}

function inferGenreFromTitle(title: string): {
  genre: string;
  genreCategory: string;
  tags: [string, string, string];
} {
  const lower = title.toLowerCase();
  if (/(murder|silent|girl|secret|shadow|mystery|blood|dark|window|gone)/.test(lower)) {
    return {
      genre: 'Psychological thriller',
      genreCategory: 'Thrillers and mysteries',
      tags: ['Thriller', 'Mystery', 'Suspense'],
    };
  }
  if (/(space|mars|star|dune|robot|code|data|ai|cyber|future|quantum)/.test(lower)) {
    return {
      genre: 'Science fiction',
      genreCategory: 'Science fiction and fantasy',
      tags: ['Sci-Fi', 'Speculative', 'Future'],
    };
  }
  if (/(love|heart|pride|kiss|summer|romance|rose)/.test(lower)) {
    return {
      genre: 'Contemporary romance',
      genreCategory: 'Romance',
      tags: ['Romance', 'Drama', 'Relationships'],
    };
  }
  if (/(life|habit|mind|brain|calm|sleep|health|body)/.test(lower)) {
    return {
      genre: 'Psychology & Wellness',
      genreCategory: 'Health, mind and body',
      tags: ['Mindset', 'Wellness', 'Non-fiction'],
    };
  }
  if (/(war|history|empire|century|biography|memoir|story of)/.test(lower)) {
    return {
      genre: 'Historical non-fiction',
      genreCategory: 'Biographies and memoirs',
      tags: ['Biography', 'History', 'Narrative'],
    };
  }
  return {
    genre: 'Literary fiction',
    genreCategory: 'Fiction and literature',
    tags: ['Literary', 'Fiction', 'Character'],
  };
}

export function analyzeBookLocally(
  rawTitle: string,
  rawAuthor: string,
  existingBooks: Book[],
  userReview?: string
): AnalyzedBookDraft {
  const title = rawTitle.trim();
  const author = rawAuthor.trim();
  const normalizedTitle = title.toLowerCase();

  // Check existing bookshelf first
  const existing = existingBooks.find(
    (b) => b.title.toLowerCase() === normalizedTitle
  );
  if (existing) {
    return {
      title: existing.title,
      author: author || existing.author,
      genre: existing.genre,
      genreCategory: existing.genreCategory,
      publishedYear: existing.publishedYear ?? 2020,
      aiSummary: existing.aiSummary,
      userReview: userReview || existing.userReview,
      tags: [
        existing.tags[0] || 'Literature',
        existing.tags[1] || 'Catalog',
        existing.tags[2] || 'Reading',
      ],
      recommendations: [
        existing.recommendations[0] || DEFAULT_ANALYZED_DRAFT.recommendations[0],
        existing.recommendations[1] || DEFAULT_ANALYZED_DRAFT.recommendations[1],
        existing.recommendations[2] || DEFAULT_ANALYZED_DRAFT.recommendations[2],
      ],
      coverUrl: existing.coverUrl,
      coverTone: existing.coverTone,
      isbn: existing.isbn,
    };
  }

  // Check curated knowledge base
  if (CURATED_KNOWLEDGE_BASE[normalizedTitle]) {
    const match = CURATED_KNOWLEDGE_BASE[normalizedTitle];
    return {
      ...match,
      author: author || match.author,
      userReview: userReview || match.userReview,
    };
  }

  // Generate structured analysis for any custom title/author
  const inferred = inferGenreFromTitle(title);
  const displayAuthor = author || 'Unknown Author';

  return {
    title,
    author: displayAuthor,
    genre: inferred.genre,
    genreCategory: inferred.genreCategory,
    publishedYear: 2022,
    aiSummary: `${title} di ${displayAuthor} intreccia una narrazione coinvolgente, costruita attorno a scelte decisive, punti di vista mutevoli e una tensione umana costante. Unendo un’atmosfera ricca a un ritmo serrato, ripaga il lettore attento dal primo capitolo fino alla rivelazione finale.`,
    userReview: userReview?.trim() || undefined,
    tags: inferred.tags,
    coverTone: pickTone(title + displayAuthor),
    recommendations: [
      {
        title: 'Piranesi',
        author: 'Susanna Clarke',
        reason:
          'Un mistero suggestivo guidato da memoria, scoperta e silenziosa meraviglia.',
      },
      {
        title: 'The Shadow of the Wind',
        author: 'Carlos Ruiz Zafón',
        reason:
          'Una narrazione ricca e stratificata che unisce intrigo letterario e profondità emotiva.',
      },
      {
        title: 'Klara and the Sun',
        author: 'Kazuo Ishiguro',
        reason:
          'Una prosa delicata e stimolante che indaga percezione e devozione.',
      },
    ],
  };
}
