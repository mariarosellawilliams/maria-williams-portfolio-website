/**
 * Single source of truth for everything shown on the site.
 *
 * To add a real photograph: put the file in /public/photos and set its `src`
 * (e.g. "/photos/lab74-01.jpg"). Leave `src: null` to show a labeled placeholder.
 * `focus` is a CSS object-position (e.g. "50% 20%") that keeps faces in frame
 * in cropped thumbnails; the lightbox always shows the full, uncropped image.
 */

export type Category =
  | 'Editorial'
  | 'Fashion'
  | 'Runway'
  | 'Commercial'
  | 'Beauty'
  | 'Music Videos'
  | 'Film'
  | 'Digitals'

export type Orientation = 'portrait' | 'landscape' | 'square'

export type Photo = {
  id: string
  src: string | null
  alt: string
  orientation: Orientation
  focus?: string
  caption?: string
  photographer?: string
}

export type CreditGroup =
  | 'Runway / Fashion / Commercial'
  | 'Music Video / Film'
  | 'Television'
  | 'Beauty / Brand'

export type Project = {
  slug: string
  title: string
  client: string
  role: string
  date?: string
  status?: string
  creditGroup: CreditGroup
  categories: Category[]
  featuredCredit?: boolean
  /** Self-produced portfolio shoots: shown in the gallery, left out of the credits list. */
  personal?: boolean
  collaborators?: { label: string; name: string }[]
  links?: { label: string; href: string }[]
  video?: ProjectVideo
  /** Short self-hosted clips shown under the main video, in place of stills. */
  clips?: Extract<ProjectVideo, { provider: 'file' }>[]
  photos: Photo[]
}

export type ProjectVideo =
  | { provider: 'youtube'; id: string; title: string }
  | { provider: 'instagram'; id: string; title: string }
  | { provider: 'file'; src: string; poster?: string; title: string; aspect: string }

export const profile = {
  name: 'Maria Williams',
  fullName: 'Maria Rosella Williams',
  descriptor: 'Model',
  titles: ['Model', 'Creative Talent'],
  location: 'Los Angeles, CA',
  email: 'mariarosella.bookings@gmail.com',
  phone: '601-951-9975',
  phoneHref: 'tel:+16019519975',
  travel: 'Available to travel for work',
  representation: 'Seeking agency representation',
  representationNote:
    'Maria is currently independent and open to agency representation. Agents and scouts are welcome to reach out directly or use the inquiry form.',
  bio: [
    'Maria Williams is a Los Angeles-based model and creative talent working across fashion, beauty, fragrance, lifestyle, streetwear, runway, and branded campaigns. Modeling is the heart of her work, and she has also appeared on screen as a background dancer and background actress in music videos and film.',
    'Her movement background through the USC Kaufman School of Dance brings ease, control, and storytelling to every frame — on set, on the runway, and in front of the camera.',
    'Alongside her creative work, Maria is a Computational Neuroscience graduate of USC. Studying how the brain perceives, moves, and feels shapes the way she approaches her craft — pairing an analytical understanding of the body and emotion with instinctive artistry, giving her work a rare, multidimensional depth.',
  ],
  /**
   * Social profiles. Set `href` to the full profile URL and `handle` to the
   * username (e.g. '@mariarosella'). Leave `href: null` to show a placeholder.
   */
  socials: [
    { label: 'Instagram', handle: '@mariaaa_williams', href: 'https://www.instagram.com/mariaaa_williams' },
    { label: 'TikTok', handle: '@rirosella', href: 'https://www.tiktok.com/@rirosella' },
  ] as { label: 'Instagram' | 'TikTok'; handle: string | null; href: string | null }[],
  heroPhotos: [
    {
      id: 'hero-front',
      src: '/photos/digital-front.png',
      alt: 'Maria Williams facing the camera against a warm cream wall, wearing a black camisole and gold hoops',
      orientation: 'landscape',
      focus: '50% 35%',
      caption: 'Front',
    },
    {
      id: 'hero-profile',
      src: '/photos/digital-profile.png',
      alt: 'Maria Williams in three-quarter profile looking to the side against a warm cream wall',
      orientation: 'landscape',
      focus: '55% 40%',
      caption: 'Three-quarter',
    },
  ] satisfies Photo[] as Photo[],
  contactPhoto: {
    id: 'contact',
    src: '/photos/contact-blues.jpeg',
    alt: 'Maria Williams in silhouetted profile holding a bottle of Blues fragrance against a glowing amber backdrop',
    orientation: 'square',
    focus: '50% 50%',
  } satisfies Photo as Photo,
}

/**
 * Résumé PDFs. To replace a file, drop the new PDF into /public and update `src`
 * (or overwrite the existing file with the same name). Leave `src: null` to show
 * a placeholder with disabled buttons until the PDF is uploaded.
 */
export type Resume = {
  id: string
  tab: string
  heading: string
  /** The two-part display title, e.g. ['Modeling', 'Résumé'] — the second part is italicized. */
  title: [string, string]
  src: string | null
  fileName: string
  orientation?: 'portrait' | 'landscape'
  /** Page images rendered from the PDF, shown as the on-page preview. Regenerate if the PDF changes. */
  pages?: { src: string; width: number; height: number }[]
}

export const resumes: Resume[] = [
  {
    id: 'modeling',
    tab: 'Modeling',
    heading: 'Modeling Résumé',
    title: ['Modeling', 'Résumé'],
    src: '/maria-williams-modeling-resume.pdf',
    fileName: 'Maria-Williams-Modeling-Resume.pdf',
    pages: [{ src: '/previews/maria-williams-modeling-resume-p1.webp', width: 1530, height: 1980 }],
  },
  {
    id: 'professional',
    tab: 'Professional',
    heading: 'Professional Résumé',
    title: ['Professional', 'Résumé'],
    src: '/maria-williams-professional-resume.pdf',
    fileName: 'Maria-Williams-Professional-Resume.pdf',
    pages: [
      { src: '/previews/maria-williams-professional-resume-p1.webp', width: 1530, height: 1980 },
      { src: '/previews/maria-williams-professional-resume-p2.webp', width: 1530, height: 1980 },
    ],
  },
  {
    id: 'comp-card',
    tab: 'Comp Card',
    heading: 'Comp Card',
    title: ['Comp', 'Card'],
    src: '/maria-williams-comp-card.pdf',
    fileName: 'Maria-Williams-Comp-Card.pdf',
    orientation: 'landscape',
    pages: [{ src: '/previews/maria-williams-comp-card-p1.webp', width: 1600, height: 1200 }],
  },
]

export const details: { label: string; value: string }[] = [
  { label: 'Height', value: `5'3"` },
  { label: 'Waist', value: '25–26"' },
  { label: 'Dress', value: '2' },
  { label: 'Shoe', value: '5.5' },
  { label: 'Hair', value: 'Dark Brown' },
  { label: 'Eyes', value: 'Dark Brown' },
  { label: 'Age', value: '23' },
  { label: 'Base', value: 'Los Angeles, CA' },
  { label: 'Ethnicity', value: 'African American, White, and Choctaw Native American' },
  { label: 'Travel', value: 'Available to travel for work' },
]

export const skills = [
  'Dance',
  'Runway',
  'Movement direction',
  'Improvisation',
  'Editorial posing',
  'Commercial modeling',
  'On-camera storytelling',
  'Music video performance',
]

export const strengths = [
  'Fashion',
  'Beauty',
  'Fragrance',
  'Streetwear',
  'Lifestyle',
  'Commercial',
  'Runway',
  'Editorial',
  'Music Video',
  'Acting',
  'Movement-Based Work',
  'Brand Storytelling',
  'DJ',
  'Piano',
  'Tennis',
  'Soccer',
  'Basketball',
]

export const training = [
  'University of Southern California — B.S. Computational Neuroscience; Minor in Dance',
  'Dance training through USC Kaufman School of Dance',
  'Film and acting coursework at USC',
]

export const petTalent =
  'Miniature Schnauzer available for pet-friendly shoots: brown, blue eyes, 17 lbs, camera-experienced and comfortable on set.'

export const projects: Project[] = [
  {
    slug: 'digitals',
    title: 'Digitals',
    client: 'Unretouched polaroids',
    role: 'Natural, no-filter reference',
    creditGroup: 'Beauty / Brand',
    categories: ['Digitals'],
    personal: true,
    photos: [
      { id: 'digitals-1', src: '/photos/digitals-05.jpeg', alt: 'Digital — front-facing headshot, hair pulled back, natural makeup', orientation: 'portrait', focus: '50% 40%' },
      { id: 'digitals-2', src: '/photos/digitals-03.jpeg', alt: 'Digital — side profile headshot', orientation: 'portrait', focus: '55% 45%' },
      { id: 'digitals-3', src: '/photos/digitals-01.jpeg', alt: 'Digital — front-facing waist-up in a black cami', orientation: 'portrait', focus: '50% 30%' },
      { id: 'digitals-4', src: '/photos/digitals-04.jpeg', alt: 'Digital — three-quarter headshot looking over the shoulder', orientation: 'portrait', focus: '50% 45%' },
      { id: 'digitals-5', src: '/photos/digitals-06.jpeg', alt: 'Digital — three-quarter headshot looking away from camera', orientation: 'portrait', focus: '50% 40%' },
      { id: 'digitals-6', src: '/photos/digitals-02.jpeg', alt: 'Digital — three-quarter waist-up looking away from camera', orientation: 'portrait', focus: '50% 30%' },
      { id: 'digitals-7', src: '/photos/digitals-07.jpeg', alt: 'Digital — smiling waist-up shot', orientation: 'portrait', focus: '50% 40%' },
      { id: 'digitals-8', src: '/photos/digitals-09.jpeg', alt: 'Digital — full-length front in black cami and black jeans against a concrete wall', orientation: 'portrait', focus: '45% 50%' },
      { id: 'digitals-9', src: '/photos/digitals-10.jpeg', alt: 'Digital — full-length side profile against a concrete wall', orientation: 'portrait', focus: '45% 50%' },
      { id: 'digitals-10', src: '/photos/digitals-08.jpeg', alt: 'Digital — full-length front in black cami and grey jeans against a sunlit wall', orientation: 'portrait', focus: '50% 50%' },
      { id: 'digitals-11', src: '/photos/digitals-11.jpeg', alt: 'Digital — full-length pose with one arm raised against a concrete wall', orientation: 'portrait', focus: '45% 50%' },
    ],
  },
  {
    slug: 'destin-conrad-nervous',
    title: '“Nervous”',
    client: 'Destin Conrad',
    role: 'Music Video Talent & Background Dancer',
    creditGroup: 'Music Video / Film',
  categories: ['Music Videos'],
  featuredCredit: true,
  links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/OOdoiz4AOzw' }],
  video: { provider: 'youtube', id: 'OOdoiz4AOzw', title: 'Destin Conrad “Nervous” official music video' },
  clips: [
    { provider: 'file', src: '/videos/nervous-01.mp4', title: 'Destin Conrad “Nervous” clip 1', aspect: '2868 / 1320' },
    { provider: 'file', src: '/videos/nervous-02.mp4', title: 'Destin Conrad “Nervous” clip 2', aspect: '2868 / 1320' },
    { provider: 'file', src: '/videos/nervous-03.mp4', title: 'Destin Conrad “Nervous” clip 3', aspect: '2868 / 1320' },
    { provider: 'file', src: '/videos/nervous-04.mp4', title: 'Destin Conrad “Nervous” clip 4', aspect: '2868 / 1320' },
    { provider: 'file', src: '/videos/nervous-05.mp4', title: 'Destin Conrad “Nervous” clip 5', aspect: '2868 / 1320' },
  ],
  photos: [
      {
        id: 'destin-conrad-nervous-5',
        src: '/photos/nervous-05.jpeg',
        alt: 'Maria Williams seated on a folding chair in a sunlit warehouse in a gold bikini top and pink ombré crochet pants on the Destin Conrad “Nervous” set',
        orientation: 'portrait',
        focus: '50% 40%',
      },
    ],
  },
  {
    slug: 'gap-campaign',
    title: 'Gap Campaign',
    client: 'Gap',
    role: 'Model',
    creditGroup: 'Runway / Fashion / Commercial',
    categories: ['Fashion', 'Commercial'],
    featuredCredit: true,
    photos: [
      {
        id: 'gap-campaign-1',
        src: '/photos/gap-01.jpeg',
        alt: 'Four models in Gap denim posing on a sunlit rooftop',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'gap-campaign-2',
        src: '/photos/gap-02.jpeg',
        alt: 'Maria Williams and two models in Gap denim against a hillside skyline',
        orientation: 'portrait',
        focus: '40% 45%',
      },
      {
        id: 'gap-campaign-3',
        src: '/photos/gap-03.jpeg',
        alt: 'Gap campaign group shot beneath a parking structure stairway',
        orientation: 'landscape',
        focus: '50% 35%',
      },
      {
        id: 'gap-campaign-4',
        src: '/photos/gap-04.jpeg',
        alt: 'Maria Williams in a green halter and denim skirt on a stairway with the Gap cast',
        orientation: 'portrait',
        focus: '30% 35%',
      },
    ],
    links: [{ label: 'Watch on Instagram', href: 'https://www.instagram.com/reel/Dbolk_qSRkg/' }],
    video: { provider: 'instagram', id: 'Dbolk_qSRkg', title: '“Wishing on a Star” Gap fashion short film' },
  },
  {
    slug: 'venice-beach',
    title: 'Venice Beach',
    client: 'Personal portfolio',
    role: 'Editorial Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Editorial', 'Fashion'],
    personal: true,
    photos: [
      {
        id: 'venice-beach-1',
        src: '/photos/venice-09.jpeg',
        alt: 'Maria Williams holding out the train of a hot pink gown at the shoreline as waves break behind her',
        orientation: 'portrait',
        focus: '50% 55%',
      },
      {
        id: 'venice-beach-2',
        src: '/photos/venice-01.jpeg',
        alt: 'Maria Williams in a hot pink slip dress between graffiti-painted palm trunks on Venice Beach',
        orientation: 'portrait',
        focus: '50% 40%',
      },
      {
        id: 'venice-beach-3',
        src: '/photos/venice-03-v2.jpeg',
        alt: 'Maria Williams in a backless pink gown looking over her shoulder against a pink graffiti wall',
        orientation: 'portrait',
        focus: '45% 40%',
      },
      {
        id: 'venice-beach-4',
        src: '/photos/venice-10.jpeg',
        alt: 'Maria Williams in a flowing pink gown between graffiti palm trunks reading VIRTUAL',
        orientation: 'portrait',
        focus: '45% 50%',
      },
      {
        id: 'venice-beach-5',
        src: '/photos/venice-07.jpeg',
        alt: 'Close profile of Maria Williams in a backless pink gown at the water under a dramatic sky',
        orientation: 'portrait',
        focus: '35% 60%',
      },
      {
        id: 'venice-beach-6',
        src: '/photos/venice-05.jpeg',
        alt: 'Maria Williams glancing back at the shoreline in a pink gown beneath sweeping clouds',
        orientation: 'portrait',
        focus: '35% 70%',
      },
      {
        id: 'venice-beach-7',
        src: '/photos/venice-08.jpeg',
        alt: 'Maria Williams standing in the surf in a pink gown, looking back toward the camera',
        orientation: 'portrait',
        focus: '35% 60%',
      },
      {
        id: 'venice-beach-8',
        src: '/photos/venice-06.jpeg',
        alt: 'Maria Williams in profile at the waterline in a pink gown with wide blue sky above',
        orientation: 'portrait',
        focus: '30% 70%',
      },
      {
        id: 'venice-beach-9',
        src: '/photos/venice-02.jpeg',
        alt: 'Maria Williams in profile on the sand with sun flare between palm trees',
        orientation: 'portrait',
        focus: '50% 55%',
      },
      {
        id: 'venice-beach-10',
        src: '/photos/venice-04.jpeg',
        alt: 'Wider shot of Maria Williams in a pink gown against a graffiti wall and blue sky',
        orientation: 'portrait',
        focus: '45% 50%',
      },
      {
        id: 'venice-beach-11',
        src: '/photos/venice-11.jpeg',
        alt: 'Maria Williams in a hot pink gown with arms outstretched against a giant painted flower mural, palm trees above',
        orientation: 'portrait',
        focus: '45% 60%',
      },
    ],
  },
  {
    slug: 'lab-74-runway',
    title: 'Lab 74 Fashion Show',
    client: 'Lab 74 Clothing Brand',
    role: 'Runway Model',
    date: 'Aug 2026',
    creditGroup: 'Runway / Fashion / Commercial',
    categories: ['Runway', 'Fashion'],
    featuredCredit: true,
    clips: [
      { provider: 'file', src: '/videos/lab-74-walk.mp4', title: 'Lab 74 Fashion Show runway walk', aspect: '9 / 16' },
    ],
    photos: [
      {
        id: 'lab-74-runway-1',
        src: '/photos/lab74-01.jpeg',
        alt: 'Maria Williams at night in a blue camo bomber, pinstripe blazer, and coral skirt for Lab 74',
        orientation: 'portrait',
        focus: '50% 25%',
      },
      {
        id: 'lab-74-runway-2',
        src: '/photos/lab74-02.jpeg',
        alt: 'Maria Williams and a fellow model in Lab 74 looks beside parked cars at night',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'lab-74-runway-3',
        src: '/photos/lab74-03.jpeg',
        alt: 'Maria Williams leaning against a red brick wall at night in a blue camo bomber with fur hood and coral maxi skirt for Lab 74',
        orientation: 'portrait',
        focus: '45% 30%',
      },
    ],
  },
  {
    slug: 'blrd-streetwear',
    title: 'BLRD Streetwear',
    client: 'BLRD',
    role: 'Model',
    creditGroup: 'Runway / Fashion / Commercial',
    categories: ['Fashion'],
    links: [{ label: 'Watch on Instagram', href: 'https://www.instagram.com/reel/Da3x0OuolL-/' }],
    video: { provider: 'instagram', id: 'Da3x0OuolL-', title: 'BLRD Streetwear campaign reel' },
    photos: [
      {
        id: 'blrd-streetwear-1',
        src: '/photos/blrd-01.jpeg',
        alt: 'Maria Williams in a brown BLRD soccer jersey leaning on a railing',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'blrd-streetwear-2',
        src: '/photos/blrd-02.jpeg',
        alt: 'Maria Williams posing with layered gold chains in a BLRD jersey',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'blrd-streetwear-3',
        src: '/photos/blrd-03.jpeg',
        alt: 'Maria Williams in a BLRD jersey at golden hour by the beach',
        orientation: 'portrait',
        focus: '50% 25%',
      },
      {
        id: 'blrd-streetwear-4',
        src: '/photos/blrd-04.jpeg',
        alt: 'Maria Williams seated on a railing in a BLRD jersey with palm trees behind',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'blrd-streetwear-5',
        src: '/photos/blrd-05.jpeg',
        alt: 'BLRD cast in soccer jerseys in front of a graffiti wall at the beach',
        orientation: 'landscape',
        focus: '60% 40%',
      },
    ],
  },
  {
    slug: 'riot-games',
    title: 'League of Legends Merch Drop',
    client: 'Riot Games',
    role: 'Model',
    creditGroup: 'Runway / Fashion / Commercial',
    categories: ['Commercial', 'Fashion'],
    featuredCredit: true,
    photos: [
      {
        id: 'riot-games-1',
        src: '/photos/riot-01.jpeg',
        alt: 'Maria Williams in a maroon League of Legends Akali hoodie in a pink set',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'riot-games-2',
        src: '/photos/riot-02.jpeg',
        alt: 'Maria Williams in a navy League of Legends Ahri tee against a pink backdrop',
        orientation: 'square',
        focus: '50% 30%',
      },
      {
        id: 'riot-games-3',
        src: '/photos/riot-03.jpeg',
        alt: 'Group in League of Legends merch around a table at a pink Chibi café, Ahri Fox tee on the back',
        orientation: 'landscape',
        focus: '50% 50%',
      },
      {
        id: 'riot-games-4',
        src: '/photos/riot-04.jpeg',
        alt: 'Maria Williams and friends in League of Legends hoodies and tees sharing drinks at the Chibi café',
        orientation: 'landscape',
        focus: '50% 50%',
      },
    ],
  },
  {
    slug: 'rooftop-pool',
    title: 'Rooftop & Pool',
    client: 'Personal portfolio',
    role: 'Swim & Lifestyle Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Editorial', 'Fashion'],
    personal: true,
    clips: [
      { provider: 'file', src: '/videos/rooftop-01.mp4', title: 'Rooftop & Pool clip 1', aspect: '9 / 16' },
      { provider: 'file', src: '/videos/rooftop-02.mp4', title: 'Rooftop & Pool clip 2', aspect: '9 / 16' },
    ],
    photos: [
      {
        id: 'rooftop-pool-2',
        src: '/photos/rooftop-02.jpeg',
        alt: 'Maria Williams looking back over her shoulder against a rooftop glass railing above the city',
        orientation: 'portrait',
        focus: '50% 35%',
      },
      {
        id: 'rooftop-pool-3',
        src: '/photos/rooftop-03.jpeg',
        alt: 'Full-length shot of Maria Williams in a tropical print set on a sunlit rooftop',
        orientation: 'portrait',
        focus: '50% 30%',
      },
      {
        id: 'rooftop-pool-4',
        src: '/photos/rooftop-04.jpeg',
        alt: 'Maria Williams with hands on hips under a bright sun flare on a rooftop',
        orientation: 'portrait',
        focus: '50% 35%',
      },
      {
        id: 'rooftop-pool-5',
        src: '/photos/rooftop-05.jpeg',
        alt: 'Maria Williams reclining on the edge of a rooftop pool beside a checkered tile wall and a 3½ ft depth marker',
        orientation: 'portrait',
        focus: '30% 55%',
      },
    ],
  },
  {
    slug: 'zernell-gillie-fragrances',
    title: 'Zernell Gillie Fragrances',
    client: 'Zernell Gillie Fragrances',
    role: 'Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Beauty', 'Commercial'],
    photos: [
      {
        id: 'zernell-gillie-fragrances-1',
        src: '/photos/zernell-gillie-01.jpeg',
        alt: 'Silhouette of Maria Williams holding a Zernell Gillie "Blues" fragrance bottle against amber light',
        orientation: 'square',
        focus: '50% 40%',
      },
    ],
  },
  {
    slug: 'santa-monica',
    title: 'Santa Monica',
    client: 'Personal portfolio',
    role: 'Swim & Lifestyle Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Editorial'],
    personal: true,
    clips: [
      { provider: 'file', src: '/videos/santa-monica-01.mp4', title: 'Santa Monica clip 1', aspect: '16 / 9' },
      { provider: 'file', src: '/videos/santa-monica-02.mp4', title: 'Santa Monica clip 2', aspect: '16 / 9' },
      { provider: 'file', src: '/videos/santa-monica-03.mp4', title: 'Santa Monica clip 3', aspect: '16 / 9' },
    ],
    photos: [
      {
        id: 'santa-monica-1',
        src: '/photos/santa-monica-04.jpeg',
        alt: 'Silhouette of Maria Williams seated on wet sand at sunset with light reflecting off the water',
        orientation: 'landscape',
        focus: '55% 60%',
      },
      {
        id: 'santa-monica-2',
        src: '/photos/santa-monica-02b.jpeg',
        alt: 'Maria Williams reclining in shallow water in a gold bikini and pink crochet skirt',
        orientation: 'landscape',
        focus: '45% 55%',
      },
      {
        id: 'santa-monica-3',
        src: '/photos/santa-monica-03.jpeg',
        alt: 'Maria Williams seated in the shallows looking down, lifeguard tower behind',
        orientation: 'landscape',
        focus: '50% 55%',
      },
      {
        id: 'santa-monica-4',
        src: '/photos/santa-monica-01.jpeg',
        alt: 'Maria Williams sitting on the sand in a gold bikini and pink crochet skirt on a busy beach',
        orientation: 'landscape',
        focus: '45% 60%',
      },
      {
        id: 'santa-monica-5',
        src: '/photos/santa-monica-05.jpeg',
        alt: 'Maria Williams posed in the shallows in a gold bikini and pink crochet skirt beside a rainbow lifeguard tower',
        orientation: 'landscape',
        focus: '40% 55%',
      },
      {
        id: 'santa-monica-6',
        src: '/photos/santa-monica-06.jpeg',
        alt: 'Maria Williams reclining in the shoreline water in a gold bikini and pink crochet skirt, her reflection beneath her',
        orientation: 'landscape',
        focus: '45% 50%',
      },
      {
        id: 'santa-monica-7',
        src: '/photos/santa-monica-07.jpeg',
        alt: 'Low angle of Maria Williams lying in the surf as foam rolls in, gold bikini and pink crochet skirt',
        orientation: 'landscape',
        focus: '50% 50%',
      },
    ],
  },
  {
    slug: 'hollywood-nights',
    title: 'Hollywood Nights',
    client: 'Personal portfolio',
    role: 'Streetwear & Lifestyle Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Editorial', 'Fashion'],
    personal: true,
    photos: [
      {
        id: 'hollywood-nights-1',
        src: '/photos/hollywood-01.jpeg',
        alt: 'Maria Williams on a Hollywood sidewalk at night in a faux fur vest, olive baggy jeans, a pink studded belt, and denim boots, looking to the side',
        orientation: 'portrait',
        focus: '50% 35%',
      },
      {
        id: 'hollywood-nights-2',
        src: '/photos/hollywood-02.jpeg',
        alt: 'Maria Williams standing under palm trees with the lit Hollywood sign behind her, wearing a faux fur vest and olive baggy jeans',
        orientation: 'portrait',
        focus: '50% 35%',
      },
      {
        id: 'hollywood-nights-3',
        src: '/photos/after-dark-02.jpeg',
        alt: 'Overhead shot of Maria Williams lying on a night sidewalk in a green denim buckle halter and studded belt, eyes closed',
        orientation: 'portrait',
        focus: '50% 45%',
      },
    ],
  },
  {
    slug: 'writerboy-film',
    title: 'Writerboy',
    client: 'Writerboy Film',
    role: 'Background Actress',
    creditGroup: 'Music Video / Film',
    categories: ['Film'],
    video: {
      provider: 'file',
      src: '/videos/writerboy-film.mp4',
      poster: '/photos/writerboy-01.jpeg',
      title: 'Writerboy film on-set clip',
      aspect: '444 / 960',
    },
    photos: [
  {
  id: 'writerboy-film-2',
  src: '/photos/writerboy-02.jpeg',
  alt: 'Two actors standing back to back aiming prop pistols beneath an arched doorway on the Writerboy film set',
  orientation: 'landscape',
  focus: '55% 40%',
  },
  {
  id: 'writerboy-film-3',
  src: '/photos/writerboy-03.jpeg',
  alt: 'Behind the scenes on Writerboy: actress in black holding two prop pistols under an arch as a cinema camera films',
  orientation: 'portrait',
  focus: '35% 50%',
  },
  ],
  },
  {
    slug: 'osita-davd-vex',
    title: '“VEX”',
    client: 'Osita Davd',
    role: 'Music Video Model',
    creditGroup: 'Music Video / Film',
    categories: ['Music Videos'],
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/_Ez3CznkglI' }],
    video: { provider: 'youtube', id: '_Ez3CznkglI', title: 'Osita Davd “VEX” music video' },
    clips: [
      { provider: 'file', src: '/videos/vex-01.mp4', title: 'Osita Davd “VEX” clip featuring Maria Williams', aspect: '16 / 9' },
    ],
    photos: [],
  },
  {
    slug: 'hedonistas-mezcal',
    title: 'Hedonistas De La Fe',
    client: 'Hedonistas De La Fe Mezcal Tequila',
    role: 'Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Commercial'],
    photos: [
      {
        id: 'hedonistas-mezcal-1',
        src: '/photos/hedonistas-01.jpeg',
        alt: 'Maria Williams in a pink cardigan laughing with friends around a fire pit, cocktail in hand, for Hedonistas De La Fe',
        orientation: 'portrait',
        focus: '78% 50%',
      },
    ],
  },
  {
    slug: 'studio-portrait',
    title: 'Studio Portrait',
    client: 'Personal portfolio',
    role: 'Beauty & Portrait Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Beauty', 'Editorial'],
    personal: true,
    photos: [
      {
        id: 'studio-portrait-1',
        src: '/photos/studio-01.jpeg',
        alt: 'Studio portrait of Maria Williams in a burgundy lace halter with layered necklaces against a deep green backdrop',
        orientation: 'portrait',
        focus: '50% 30%',
      },
    ],
  },
  {
    slug: 'extras',
    title: 'Extras',
    client: 'Personal portfolio',
    role: 'Model',
    creditGroup: 'Beauty / Brand',
    categories: ['Editorial', 'Fashion'],
    personal: true,
    photos: [
      { id: 'extras-1', src: '/photos/grad-04.jpeg', alt: 'Maria Williams in a hot pink gown and red USC graduation stole standing in the shallow surf under a sweeping blue sky', orientation: 'portrait', focus: '50% 70%' },
      { id: 'extras-2', src: '/photos/grad-01.jpeg', alt: 'Maria Williams in a hot pink gown and USC graduation stole on the wet sand at the water’s edge', orientation: 'portrait', focus: '75% 60%' },
      { id: 'extras-3', src: '/photos/grad-02.jpeg', alt: 'Maria Williams on the beach in a hot pink gown, arms outstretched holding her graduation stole wide', orientation: 'portrait', focus: '45% 60%' },
      { id: 'extras-4', src: '/photos/grad-03.jpeg', alt: 'Waist-up portrait of Maria Williams in a hot pink gown and red USC stole with the ocean and pier behind her', orientation: 'portrait', focus: '50% 40%' },
      { id: 'extras-5', src: '/photos/grad-05.jpeg', alt: 'Maria Williams in a black graduation gown over a pink dress in front of a colorful graffiti wall on the sand', orientation: 'portrait', focus: '50% 60%' },
      { id: 'extras-6', src: '/photos/grad-06.jpeg', alt: 'Maria Williams in a hot pink gown and woven serape stole beside a graffiti-painted palm trunk on the beach', orientation: 'portrait', focus: '45% 55%' },
      { id: 'extras-7', src: '/photos/beach-sarong-01.jpeg', alt: 'Maria Williams on the sand in a floral bikini, holding a bright floral sarong against a blue sky', orientation: 'portrait', focus: '45% 55%' },
      { id: 'extras-8', src: '/photos/beach-sarong-02.jpeg', alt: 'Maria Williams posing on the beach in a floral bikini top and wrapped floral sarong', orientation: 'portrait', focus: '55% 55%' },
      { id: 'extras-9', src: '/photos/beach-sarong-03.jpeg', alt: 'Profile of Maria Williams on the beach in a floral bikini and sarong, looking out at the ocean', orientation: 'portrait', focus: '45% 45%' },
      { id: 'extras-10', src: '/photos/garage-01.jpeg', alt: 'Maria Williams in a pink crop top and black track pants standing in a concrete parking garage', orientation: 'portrait', focus: '55% 45%' },
      { id: 'extras-11', src: '/photos/garage-02.jpeg', alt: 'Maria Williams facing the camera in a pink crop top and black track pants in a parking garage', orientation: 'portrait', focus: '50% 45%' },
    ],
  },
  {
    slug: 'lurks-turbulence',
    title: '“Turbulence”',
    client: 'Lurks',
    role: 'Music Video Model',
    creditGroup: 'Music Video / Film',
    categories: ['Music Videos'],
    links: [{ label: 'Watch on Instagram', href: 'https://www.instagram.com/reel/Dcruq6sPyxd/' }],
    video: { provider: 'instagram', id: 'Dcruq6sPyxd', title: 'Lurks “Turbulence” music video' },
    photos: [],
  },
  {
    slug: 'apple-music',
    title: 'Apple Music',
    client: 'Apple Music',
    role: 'Stand-in Model',
    creditGroup: 'Runway / Fashion / Commercial',
    categories: ['Commercial'],
    featuredCredit: true,
    photos: [],
  },
  {
    slug: 'sony-door-3',
    title: 'Door 3',
    client: 'SONY Productions',
    role: 'Game Show Contestant',
    date: 'October 2026',
    creditGroup: 'Television',
  categories: ['Film'],
  links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/JRqCPsCab9A' }],
  video: { provider: 'youtube', id: 'JRqCPsCab9A', title: 'SONY Productions “Door 3” game show' },
  clips: [
  { provider: 'file', src: '/videos/door-3-01.mp4', title: 'SONY Productions “Door 3” clip featuring Maria Williams', aspect: '16 / 9' },
  ],
  photos: [],
  },
  ]

/** Curated images for the home page "Selected Work" grid, in display order. */
export const selectedWork: { project: string; photo: string }[] = [
  { project: 'venice-beach', photo: 'venice-beach-3' },
  { project: 'zernell-gillie-fragrances', photo: 'zernell-gillie-fragrances-1' },
  { project: 'lab-74-runway', photo: 'lab-74-runway-2' },
  { project: 'studio-portrait', photo: 'studio-portrait-1' },
  { project: 'rooftop-pool', photo: 'rooftop-pool-2' },
  { project: 'venice-beach', photo: 'venice-beach-6' },
  { project: 'venice-beach', photo: 'venice-beach-1' },
  { project: 'riot-games', photo: 'riot-games-1' },
  { project: 'rooftop-pool', photo: 'rooftop-pool-4' },
  { project: 'blrd-streetwear', photo: 'blrd-streetwear-4' },
  { project: 'rooftop-pool', photo: 'rooftop-pool-5' },
  { project: 'destin-conrad-nervous', photo: 'destin-conrad-nervous-5' },
  { project: 'venice-beach', photo: 'venice-beach-5' },
]

export const creditGroups: CreditGroup[] = [
  'Runway / Fashion / Commercial',
  'Music Video / Film',
  'Television',
  'Beauty / Brand',
]

export function getSelectedWork() {
  return selectedWork.flatMap(({ project, photo }) => {
    const p = projects.find((x) => x.slug === project)
    const ph = p?.photos.find((x) => x.id === photo)
    return p && ph ? [{ project: p, photo: ph }] : []
  })
}
