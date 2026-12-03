import { ReadingTest } from '../types';

export const ACADEMIC_READING_TEST: ReadingTest = {
  id: 'acad-read-01',
  title: 'Academic Reading Practice Test 1',
  examType: 'academic',
  timeLimitMinutes: 60,
  passages: [
    {
      id: 'p-1',
      sectionNumber: 1,
      title: 'The Rise of Urban Vertical Farming',
      subtitle: 'How closed-loop aeroponics and LED spectrums are transforming metropolitan food security',
      content: `Paragraph A
By the mid-21st century, approximately 68 percent of the global population is projected to reside in urban centres. This demographic migration, combined with the loss of arable land due to soil depletion, salinization, and climate volatility, has prompted agricultural scientists to investigate alternative paradigms. Among the most promising innovations is vertical farming: the cultivation of crops in vertically stacked layers integrated into skyscrapers, repurposed industrial warehouses, or subterranean facilities.

Paragraph B
Unlike conventional horizontal monoculture, modern vertical farms rely on controlled-environment agriculture (CEA). In these facilities, environmental factors—including relative humidity, carbon dioxide enrichment, ambient temperature, and diurnal light rhythms—are rigorously monitored via sensory networks. Rather than depending on soil, crops are suspended using aeroponics or hydroponics. In aeroponics, roots misted with nutrient-dense aqueous solutions absorb minerals up to 30 percent faster while consuming roughly 95 percent less water than conventional field irrigation.

Paragraph C
Furthermore, the elimination of soil virtually eradicates soil-borne pathogens and the need for synthetic chemical pesticides. Crops can be cultivated continuously throughout the twelve-month calendar without vulnerability to seasonal frosts, hailstorms, or prolonged droughts. Proponents also underscore the dramatic reduction in food transportation emissions, known colloquially as "food miles." Because urban farms operate inside municipal perimeters, fresh produce reaches consumer plates within hours of harvest rather than spending days traversing continents in refrigerated freight.

Paragraph D
Despite these conspicuous advantages, vertical farming faces substantial economic and technological hurdles. The capital expenditure required for high-grade LED fixtures, climate-control HVAC systems, and automated harvesting robotics is exceptionally elevated. Critics emphasize that while water consumption decreases, electricity consumption surges dramatically. If the energy powering the photosynthetic lighting arrays originates from fossil fuels, the net carbon footprint of vertical produce can paradoxically exceed that of open-field farming transported by truck.

Paragraph E
To circumvent this energetic conundrum, pioneering agricultural architects are pioneering hybrid infrastructure. Facilities are increasingly co-located adjacent to geothermal taps, municipal wastewater treatment plants, or industrial facilities where waste heat can be recycled. Moreover, advancements in photosynthetic photon efficacy—custom-tailoring violet and deep-red wavelength spectrums tailored to chlorophyll absorption peaks—have diminished the wattage needed per kilogram of biomass by over 40 percent in recent trials. As modular renewable microgrids expand, vertical farming may transition from an experimental niche into an indispensable cornerstone of civic resilience.`,
      questions: [
        {
          id: 'q-1',
          questionNumber: 1,
          type: 'true-false-not-given',
          prompt: 'By the middle of the 21st century, nearly seven in ten humans are expected to live in cities.',
          correctAnswer: 'TRUE',
          explanation: 'Paragraph A states that "approximately 68 percent of the global population is projected to reside in urban centres" by mid-century, which corresponds directly to nearly 7 in 10.',
          passageEvidence: 'By the mid-21st century, approximately 68 percent of the global population is projected to reside in urban centres.',
        },
        {
          id: 'q-2',
          questionNumber: 2,
          type: 'true-false-not-given',
          prompt: 'Aeroponic farming methods require substantially more water than standard open-field agriculture.',
          correctAnswer: 'FALSE',
          explanation: 'Paragraph B explicitly specifies that aeroponics consumes "roughly 95 percent less water than conventional field irrigation," contradicting the claim.',
          passageEvidence: 'roots misted with nutrient-dense aqueous solutions absorb minerals up to 30 percent faster while consuming roughly 95 percent less water than conventional field irrigation.',
        },
        {
          id: 'q-3',
          questionNumber: 3,
          type: 'true-false-not-given',
          prompt: 'Most commercial vertical farms currently generate a higher profit margin than traditional wheat farms.',
          correctAnswer: 'NOT GIVEN',
          explanation: 'While the passage discusses capital costs, electricity expenses, and high equipment costs in Paragraph D, it never compares the specific profit margins between vertical farms and traditional wheat farms.',
          passageEvidence: 'The capital expenditure required for high-grade LED fixtures... is exceptionally elevated.',
        },
        {
          id: 'q-4',
          questionNumber: 4,
          type: 'multiple-choice',
          prompt: 'According to Paragraph D, what is the primary environmental risk associated with vertical farming?',
          options: [
            'Excessive contamination of municipal runoff water',
            'Surging electricity usage if powered by fossil fuels',
            'Overuse of synthetic chemical fertilizers',
            'Disturbance of local wildlife migration patterns',
          ],
          correctAnswer: 'Surging electricity usage if powered by fossil fuels',
          explanation: 'Paragraph D notes: "If the energy powering the photosynthetic lighting arrays originates from fossil fuels, the net carbon footprint of vertical produce can paradoxically exceed that of open-field farming".',
          passageEvidence: 'If the energy powering the photosynthetic lighting arrays originates from fossil fuels, the net carbon footprint of vertical produce can paradoxically exceed that of open-field farming',
        },
        {
          id: 'q-5',
          questionNumber: 5,
          type: 'sentence-completion',
          prompt: 'Researchers have reduced lighting wattage by focusing specifically on violet and _______ wavelength spectrums.',
          options: ['deep-red', 'yellow-green', 'ultraviolet', 'infrared'],
          correctAnswer: 'deep-red',
          explanation: 'Paragraph E specifies: "custom-tailoring violet and deep-red wavelength spectrums tailored to chlorophyll absorption peaks".',
          passageEvidence: 'custom-tailoring violet and deep-red wavelength spectrums tailored to chlorophyll absorption peaks',
        },
      ],
    },
    {
      id: 'p-2',
      sectionNumber: 2,
      title: 'Cognitive Advantages of the Bilingual Mind',
      subtitle: 'Investigating neuroplasticity and the executive control mechanism across the lifespan',
      content: `Paragraph A
For decades throughout the twentieth century, conventional pedagogical consensus warned that exposing young children to two languages simultaneously risked developmental delays, semantic confusion, and stunted linguistic fluency. It was assumed that the human brain possessed a finite conceptual capacity that would be diluted by juggling two distinct lexicons. However, rigorous neuroimaging and psychological experiments over the past twenty-five years have dismantled this outdated myth, illuminating instead a profound suite of cognitive benefits.

Paragraph B
The core cognitive mechanism enriched by lifelong bilingualism is known as the "executive function" system. Executive function comprises a cluster of higher-order mental processes, including inhibitory control, attentional switching, working memory, and cognitive flexibility. When a bilingual individual communicates, both linguistic systems remain subconsciously active within the cerebral cortex. To utter a single coherent sentence in Spanish without slipping into French, the brain must continuously suppress the competitor language. This constant mental effort acts as an intense physical workout for the prefrontal cortex.

Paragraph C
Dr. Ellen Bialystok and colleagues conducted pioneering experiments measuring reaction times during task-switching protocols, such as the dimensional change card sort. Across all age brackets, bilingual participants consistently outperformed monolinguals in resolving perceptual conflict and filtering irrelevant sensory distractions. Strikingly, this discrepancy was most pronounced among aging cohorts. Bilingual individuals demonstrated a remarkable buffer against cognitive decline, showing greater preservation of white-matter integrity in deep brain structures.

Paragraph D
Most remarkably, clinical epidemiological studies conducted across multiple continents demonstrate that bilingual patients diagnosed with neurodegenerative conditions such as Alzheimer’s disease develop clinical symptoms an average of four to five years later than monolingual peers with identical levels of physiological brain pathology. Although bilingualism does not prevent the underlying cellular degeneration, it generates what neuroscientists designate "cognitive reserve"—an alternative network of neural pathways that compensates for damaged sectors.

Paragraph E
Nevertheless, the bilingual advantage is not universally absolute across every metric. Monolingual individuals generally command slightly larger vocabularies within their single mother tongue, and they experience slightly fewer "tip-of-the-tongue" lexical retrieval moments during high-pressure recall tasks. Yet when evaluated from the standpoint of holistic neuroadaptation, the bilingual brain emerges as exceptionally adept at navigating ambiguity, multitasking in chaotic environments, and sustaining executive longevity well into senescence.`,
      questions: [
        {
          id: 'q-6',
          questionNumber: 6,
          type: 'yes-no-not-given',
          prompt: 'Twentieth-century educators widely encouraged raising children with multiple languages from infancy.',
          correctAnswer: 'NO',
          explanation: 'Paragraph A specifies that conventional twentieth-century consensus "warned that exposing young children to two languages simultaneously risked developmental delays", which directly contradicts the statement.',
          passageEvidence: 'conventional pedagogical consensus warned that exposing young children to two languages simultaneously risked developmental delays',
        },
        {
          id: 'q-7',
          questionNumber: 7,
          type: 'yes-no-not-given',
          prompt: 'Bilingual people suppress one language completely so that it never activates in the brain while speaking another.',
          correctAnswer: 'NO',
          explanation: 'Paragraph B explains that "both linguistic systems remain subconsciously active within the cerebral cortex," and the brain must actively suppress it, rather than it remaining inactive.',
          passageEvidence: 'When a bilingual individual communicates, both linguistic systems remain subconsciously active within the cerebral cortex.',
        },
        {
          id: 'q-8',
          questionNumber: 8,
          type: 'yes-no-not-given',
          prompt: 'Bilingualism cures the cellular degeneration that causes Alzheimer’s disease.',
          correctAnswer: 'NO',
          explanation: 'Paragraph D explicitly clarifies that "Although bilingualism does not prevent the underlying cellular degeneration, it generates... cognitive reserve".',
          passageEvidence: 'Although bilingualism does not prevent the underlying cellular degeneration, it generates what neuroscientists designate "cognitive reserve"',
        },
        {
          id: 'q-9',
          questionNumber: 9,
          type: 'multiple-choice',
          prompt: 'In which area do monolingual individuals typically perform slightly better than bilinguals?',
          options: [
            'Attentional switching in chaotic settings',
            'Size of vocabulary in their native tongue and speed of lexical retrieval',
            'Recovery time from traumatic physical brain injury',
            'Multitasking and handling sensory distractions',
          ],
          correctAnswer: 'Size of vocabulary in their native tongue and speed of lexical retrieval',
          explanation: 'Paragraph E states that monolinguals "command slightly larger vocabularies within their single mother tongue, and they experience slightly fewer tip-of-the-tongue lexical retrieval moments".',
          passageEvidence: 'Monolingual individuals generally command slightly larger vocabularies within their single mother tongue, and they experience slightly fewer "tip-of-the-tongue" lexical retrieval moments',
        },
      ],
    },
    {
      id: 'p-3',
      sectionNumber: 3,
      title: 'Deep Ocean Bioluminescence and Biomimetic Engineering',
      subtitle: 'How abyssal light production is inspiring next-generation medical imaging and optical communication',
      content: `Paragraph A
In the oceanic twilight zone—the mesopelagic layer extending from 200 to 1,000 metres below the sea surface—solar irradiance rapidly attenuates to absolute zero. In this perpetually darkened realm, more than 75 percent of pelagic organisms generate their own endogenous living illumination. Known as bioluminescence, this biochemical reaction is fundamentally distinct from fluorescence or phosphorescence, as it does not rely on prior light absorption. Instead, it involves the enzymatic oxidation of a substrate called luciferin, catalyzed by the enzyme luciferase.

Paragraph B
Evolutionary biologists have identified a diverse spectrum of survival adaptations mediated by bioluminescence. Many cephalopods and teleost fish utilize counterillumination: photophores positioned along their ventral bellies emit light that mirrors the exact hue, intensity, and downwelling luminescence from the distant surface. This effectively erases their silhouette when viewed by upward-looking predators below. Other species, such as the anglerfish, employ photic lures to mesmerize prey, while ostracods discharge brilliant azure clouds of luminous fluid to disorient attackers during escape.

Paragraph C
The precision and thermal efficiency of this biological light conversion are unmatched by anthropogenic devices. Whereas an incandescent light bulb converts less than 10 percent of input energy into visible photons (with over 90 percent lost as thermal waste), bioluminescent luciferin reactions boast an energetic efficiency approaching 98 percent. It is virtually "cold light." Biomedical engineers are exploiting this extraordinary thermodynamic property to revolutionize non-invasive in-vivo diagnostics.

Paragraph D
By bioengineering mammalian cells with modified firefly or marine coelenterazine luciferase genes, researchers can track metastatic cancer cells navigating through circulatory systems in living laboratory subjects in real time. Because mammalian tissues do not natively fluoresce, the signal-to-noise ratio of bioluminescent markers is remarkably pristine. Furthermore, optical telecommunication researchers are studying the micro-lenses of oceanic siphonophores to construct ultra-low-loss underwater fiber-optic connectors capable of withstanding colossal abyssal hydrostatic pressures.`,
      questions: [
        {
          id: 'q-10',
          questionNumber: 10,
          type: 'multiple-choice',
          prompt: 'What distinguishes bioluminescence from fluorescence and phosphorescence?',
          options: [
            'It can only exist in sub-zero water temperatures',
            'It is generated through biochemical oxidation without needing prior light absorption',
            'It requires sunlight to recharge photophore cells',
            'It is restricted exclusively to vertebrate species',
          ],
          correctAnswer: 'It is generated through biochemical oxidation without needing prior light absorption',
          explanation: 'Paragraph A clarifies: "this biochemical reaction is fundamentally distinct from fluorescence or phosphorescence, as it does not rely on prior light absorption. Instead, it involves the enzymatic oxidation of a substrate called luciferin".',
          passageEvidence: 'this biochemical reaction is fundamentally distinct from fluorescence or phosphorescence, as it does not rely on prior light absorption.',
        },
        {
          id: 'q-11',
          questionNumber: 11,
          type: 'multiple-choice',
          prompt: 'How does counterillumination protect aquatic organisms against underwater predators?',
          options: [
            'By blinding predators with sudden high-voltage flashes',
            'By matching downward surface illumination to eliminate their shadow silhouette from below',
            'By generating toxic electric pulses through ventral scales',
            'By raising the surrounding water temperature',
          ],
          correctAnswer: 'By matching downward surface illumination to eliminate their shadow silhouette from below',
          explanation: 'Paragraph B explains counterillumination: "photophores positioned along their ventral bellies emit light that mirrors the exact hue... effectively erasing their silhouette when viewed by upward-looking predators below."',
          passageEvidence: 'photophores positioned along their ventral bellies emit light that mirrors the exact hue... effectively erases their silhouette when viewed by upward-looking predators below.',
        },
        {
          id: 'q-12',
          questionNumber: 12,
          type: 'true-false-not-given',
          prompt: 'Bioluminescent reactions produce significant amounts of wasted heat energy.',
          correctAnswer: 'FALSE',
          explanation: 'Paragraph C states that bioluminescence boasts "an energetic efficiency approaching 98 percent. It is virtually cold light," unlike incandescent bulbs that lose 90% as heat.',
          passageEvidence: 'bioluminescent luciferin reactions boast an energetic efficiency approaching 98 percent. It is virtually "cold light."',
        },
      ],
    },
  ],
};

export const GENERAL_TRAINING_READING_TEST: ReadingTest = {
  id: 'gt-read-01',
  title: 'General Training Reading Practice Test 1',
  examType: 'general',
  timeLimitMinutes: 60,
  passages: [
    {
      id: 'gt-p-1',
      sectionNumber: 1,
      title: 'Riverside Community Leisure Centre — Rules and Membership Policy',
      subtitle: 'Guidelines for multi-purpose gym, pool, and family sports facilities',
      content: `Section 1: General Access and Locker Protocol
All members and day-pass visitors must present an active barcode card or digital app pass at the reception turnstile upon entry. Lockers in the changing pavilion operate via a refundable £1 coin mechanism or an RFID wristband available for purchase at the front desk. Lockers are intended for temporary day use only. Any locker found secured after closing hours (10:30 PM on weekdays, 8:00 PM on weekends) will be opened by facility security, and contents will be catalogued in lost property for a maximum of 14 days before disposal or donation.

Section 2: Aquatic Pavilion Safety Guidelines
Children under the age of eight must be accompanied into the water by a responsible adult (aged 16 or over) at all times, with a maximum supervisory ratio of two children per adult. Swimming caps are mandatory in the 25-metre competition lanes. Snorkels and hard-shell fins are strictly prohibited during public family swim sessions to prevent accidental injury. Lane 1 is reserved continuously for gentle swimming and rehabilitation exercises.

Section 3: Cancellation and Freezing Terms
Members enrolled on monthly direct-debit contracts may freeze their membership for up to three calendar months within any twelve-month rolling period, provided a written notice is delivered to management at least 10 working days prior to the billing cycle. A modest administrative fee of £5 per suspended month applies. Cancellations require 30 days formal notice.`,
      questions: [
        {
          id: 'gt-q-1',
          questionNumber: 1,
          type: 'true-false-not-given',
          prompt: 'Locker contents left overnight are immediately discarded on the following morning.',
          correctAnswer: 'FALSE',
          explanation: 'Section 1 states that contents left after closing will be catalogued in lost property for up to 14 days before disposal or donation.',
          passageEvidence: 'contents will be catalogued in lost property for a maximum of 14 days before disposal or donation.',
        },
        {
          id: 'gt-q-2',
          questionNumber: 2,
          type: 'true-false-not-given',
          prompt: 'A sixteen-year-old is legally permitted to supervise two children under age eight in the pool.',
          correctAnswer: 'TRUE',
          explanation: 'Section 2 specifies that children under 8 must be accompanied by a responsible adult aged 16 or over with a maximum ratio of two children per adult.',
          passageEvidence: 'accompanied into the water by a responsible adult (aged 16 or over) at all times, with a maximum supervisory ratio of two children per adult.',
        },
        {
          id: 'gt-q-3',
          questionNumber: 3,
          type: 'multiple-choice',
          prompt: 'How much notice is required to cancel a monthly membership?',
          options: ['10 working days', '14 days', '30 days', '3 calendar months'],
          correctAnswer: '30 days',
          explanation: 'Section 3 clearly states: "Cancellations require 30 days formal notice."',
          passageEvidence: 'Cancellations require 30 days formal notice.',
        },
      ],
    },
  ],
};
