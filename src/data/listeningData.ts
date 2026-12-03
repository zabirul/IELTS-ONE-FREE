import { ListeningTest } from '../types';

export const SAMPLE_LISTENING_TEST: ListeningTest = {
  id: 'listen-full-01',
  title: 'IELTS Listening Practice Test 1',
  timeLimitMinutes: 30,
  sections: [
    {
      id: 'ls-1',
      sectionNumber: 1,
      title: 'Section 1: Community Cycling Tour & Equipment Booking',
      contextDescription: 'A dialogue between a customer (Liam) and a recreation center tour coordinator (Sarah).',
      accent: 'British',
      audioScript: `Sarah: Good morning, Highfield Active Leisure and Cycling Tours. Sarah speaking, how can I help you?
Liam: Hello Sarah! I’m calling to enquire about the upcoming weekend coastal trail tour. My friend and I are keen to join this Saturday.
Sarah: Splendid! The Saturday coastal excursion departs promptly at 8:30 AM from the North Harbor Pavilion. May I take your full name, please?
Liam: Yes, it’s Liam Henderson. That’s H-E-N-D-E-R-S-O-N.
Sarah: Thank you, Mr. Henderson. And a contact mobile number?
Liam: It’s 07700 900482.
Sarah: Perfect. Now, will you be bringing your own bicycles, or would you require rental equipment from our fleet?
Liam: We will need two hybrid bikes, please. Also, my friend mentioned that helmets and high-visibility vests are provided free of charge?
Sarah: That’s correct. Safety helmets and reflective vests are complimentary. We also include a lightweight repair kit with each rental.
Liam: Excellent. And what is the total distance of the coastal route?
Sarah: The standard route covers 24 kilometres. We take a comfortable 45-minute lunch break at the Seabreeze Cafe around midday, and we conclude back at the harbor by approximately 2:30 in the afternoon.
Liam: That sounds ideal. How much is the total fee for two participants with bike hire?
Sarah: The standard booking fee is £35 per cyclist, including insurance and the guide. So for two people, the total is £70.
Liam: Wonderful. Can I secure that with a credit card now?`,
      questions: [
        {
          id: 'lq-1',
          questionNumber: 1,
          type: 'form-completion',
          prompt: 'Caller name: Liam _______',
          correctAnswer: 'Henderson',
          explanation: 'Sarah asks for the caller’s full name and Liam spells it out: "H-E-N-D-E-R-S-O-N".',
          transcriptEvidence: 'Liam: Yes, it’s Liam Henderson. That’s H-E-N-D-E-R-S-O-N.',
        },
        {
          id: 'lq-2',
          questionNumber: 2,
          type: 'form-completion',
          prompt: 'Departure location: North _______ Pavilion',
          correctAnswer: 'Harbor',
          explanation: 'Sarah states that the excursion departs from the "North Harbor Pavilion". (Accepts Harbor or Harbour)',
          transcriptEvidence: 'The Saturday coastal excursion departs promptly at 8:30 AM from the North Harbor Pavilion.',
        },
        {
          id: 'lq-3',
          questionNumber: 3,
          type: 'form-completion',
          prompt: 'Total distance of standard route: _______ kilometres',
          correctAnswer: '24',
          explanation: 'Sarah confirms: "The standard route covers 24 kilometres."',
          transcriptEvidence: 'Sarah: The standard route covers 24 kilometres.',
        },
        {
          id: 'lq-4',
          questionNumber: 4,
          type: 'form-completion',
          prompt: 'Total booking fee for two cyclists: £_______',
          correctAnswer: '70',
          explanation: 'Sarah says the fee is £35 per cyclist, so for two people the total is £70.',
          transcriptEvidence: 'So for two people, the total is £70.',
        },
      ],
    },
    {
      id: 'ls-2',
      sectionNumber: 2,
      title: 'Section 2: Monologue on the Redstone Wildlife Sanctuary',
      contextDescription: 'A talk by the head park warden introducing newly expanded nature paths and visitor facilities.',
      accent: 'Australian',
      audioScript: `Warden: Welcome everyone to the Redstone Wildlife Sanctuary visitor briefing! My name is Keith, and I’m delighted to welcome our morning volunteer group.
Over the past eighteen months, our conservation trust has completed a major restoration of the eastern wetlands. If you look at your trail maps, you will notice three primary colour-coded routes.
The Blue Trail winds through our eucalyptus canopy. It’s roughly two kilometres long and offers exceptional viewing blinds for spotting native koalas and honeyeaters. Please note that the wooden footbridge on the northern bend of the Blue Trail is undergoing structural reinforcement this week, so follow the yellow detour signs.
Next, the Red Trail leads directly along the riverbank towards the nocturnal wildlife pavilion. The nocturnal house opens at 11:00 AM daily, featuring automated low-red spectrum lighting so that visitors can observe our bilbies and sugar gliders without causing them disorientation.
Lastly, our visitor center facilities have been expanded. The gift shop and botanical nursery now support cashless electronic payments exclusively. If you wish to purchase organic birdseed or plant saplings, please use tap-and-go contactless payment.
Before we head out, remember our golden sanctuary rule: always keep a minimum distance of five metres from any kangaroos or emus, and ensure all snack wrappers are stored securely inside your backpacks.`,
      questions: [
        {
          id: 'lq-5',
          questionNumber: 5,
          type: 'multiple-choice',
          prompt: 'Why is there a detour on the Blue Trail?',
          options: [
            'Flooding caused by excessive winter rain',
            'Maintenance work on a wooden footbridge',
            'Nesting season of native birds',
            'Tree clearing for a new road',
          ],
          correctAnswer: 'Maintenance work on a wooden footbridge',
          explanation: 'The warden explains: "the wooden footbridge on the northern bend of the Blue Trail is undergoing structural reinforcement this week".',
          transcriptEvidence: 'the wooden footbridge on the northern bend of the Blue Trail is undergoing structural reinforcement this week',
        },
        {
          id: 'lq-6',
          questionNumber: 6,
          type: 'note-completion',
          prompt: 'The nocturnal pavilion uses _______ lighting to avoid disorienting animals.',
          options: ['low-red', 'ultraviolet', 'green-fluorescent', 'amber'],
          correctAnswer: 'low-red',
          explanation: 'Keith mentions the pavilion features "automated low-red spectrum lighting so that visitors can observe our bilbies and sugar gliders without causing them disorientation."',
          transcriptEvidence: 'featuring automated low-red spectrum lighting so that visitors can observe our bilbies and sugar gliders',
        },
        {
          id: 'lq-7',
          questionNumber: 7,
          type: 'note-completion',
          prompt: 'Visitors are instructed to maintain a minimum distance of _______ metres from wildlife.',
          options: ['two', 'five', 'ten', 'fifteen'],
          correctAnswer: 'five',
          explanation: 'The warden states: "always keep a minimum distance of five metres from any kangaroos or emus".',
          transcriptEvidence: 'always keep a minimum distance of five metres from any kangaroos or emus',
        },
      ],
    },
    {
      id: 'ls-3',
      sectionNumber: 3,
      title: 'Section 3: Academic Tutorial on Urban Heat Islands',
      contextDescription: 'A discussion between two environmental architecture students (Clara and Marcus) and their professor.',
      accent: 'American',
      audioScript: `Professor: Good afternoon, Clara and Marcus. Let's look over your preliminary seminar presentation on mitigating urban heat islands in subtropical metropolises.
Clara: Thanks, Professor Vance. We began by analyzing infrared satellite thermal data across downtown Phoenix and Tokyo. The contrast between vegetated residential zones and dense commercial districts with concrete asphalt was dramatic—often varying by as much as 7 to 9 degrees Celsius at dusk.
Marcus: Exactly. And our primary thesis argues that high-albedo reflective roof coatings yield an immediate, cost-effective thermodynamic impact compared to intensive structural retrofits.
Professor: That is an intriguing hypothesis, Marcus. But what did your literature review uncover regarding the trade-offs of reflective cool roofs?
Clara: That was the fascinating discovery! While high-albedo surfaces bounce solar radiation back into the atmosphere, if the surrounding buildings feature reflective glass facades, that deflected heat can inadvertently increase thermal glare for pedestrians walking at ground level.
Professor: Precisely. That is why contemporary urban microclimate models advocate for integrated green roofs with drought-tolerant sedum plants rather than purely reflective membranes alone. What about your methodology section?
Marcus: For our case study, we decided to focus on Singapore’s rooftop greenery incentives, which subsidize up to 50 percent of installation costs for residential high-rises.
Professor: Excellent choice. Make sure you contrast Singapore’s policy framework with municipal bylaws in European cities such as Stuttgart, where green roofs have been legally mandatory on flat roofs since the late 1990s.`,
      questions: [
        {
          id: 'lq-8',
          questionNumber: 8,
          type: 'multiple-choice',
          prompt: 'What temperature discrepancy did Clara and Marcus find between urban concrete and vegetated zones?',
          options: ['2 to 4 degrees', '5 to 6 degrees', '7 to 9 degrees', 'Over 12 degrees'],
          correctAnswer: '7 to 9 degrees',
          explanation: 'Clara explains that the contrast was "often varying by as much as 7 to 9 degrees Celsius at dusk."',
          transcriptEvidence: 'often varying by as much as 7 to 9 degrees Celsius at dusk.',
        },
        {
          id: 'lq-9',
          questionNumber: 9,
          type: 'multiple-choice',
          prompt: 'What potential negative side effect of reflective cool roofs did Clara point out?',
          options: [
            'Damage to building drainage systems',
            'Increased thermal glare for pedestrians at street level',
            'Accelerated deterioration of rooftop solar panels',
            'Excessive weight causing structural strain',
          ],
          correctAnswer: 'Increased thermal glare for pedestrians at street level',
          explanation: 'Clara notes: "that deflected heat can inadvertently increase thermal glare for pedestrians walking at ground level."',
          transcriptEvidence: 'that deflected heat can inadvertently increase thermal glare for pedestrians walking at ground level.',
        },
        {
          id: 'lq-10',
          questionNumber: 10,
          type: 'note-completion',
          prompt: 'The European city of _______ has mandated green roofs on flat buildings since the 1990s.',
          options: ['Stuttgart', 'Munich', 'Zurich', 'Copenhagen'],
          correctAnswer: 'Stuttgart',
          explanation: 'The professor mentions: "contrast Singapore’s policy framework with municipal bylaws in European cities such as Stuttgart, where green roofs have been legally mandatory".',
          transcriptEvidence: 'European cities such as Stuttgart, where green roofs have been legally mandatory on flat roofs since the late 1990s.',
        },
      ],
    },
    {
      id: 'ls-4',
      sectionNumber: 4,
      title: 'Section 4: Academic Lecture on Oceanic Thermohaline Circulation',
      contextDescription: 'A university oceanography lecture examining global thermohaline conveyor belts.',
      accent: 'British',
      audioScript: `Lecturer: Today we shall examine the planetary heat engine known as the global ocean conveyor, or thermohaline circulation. Unlike surface currents, which are propelled predominantly by atmospheric wind patterns, thermohaline flow is governed fundamentally by subtle differences in water density, dictated by temperature and salinity.
The principal deep-water generation engine operates in the sub-polar North Atlantic, specifically around the Greenland and Norwegian Seas. Here, warm surface water carried northward by the Gulf Stream loses thermal energy to the frigid Arctic atmosphere. Simultaneously, as sea ice forms, salts are excluded from the crystal matrix through a process called brine rejection.
This leaves the surrounding seawater extraordinarily cold and hypersaline. Because cold, salty water possesses maximum thermodynamic density, it sinks rapidly towards the ocean floor—plunging miles beneath the surface into massive underwater cataracts known as deep-water chimneys.
This downwelling water constitutes the North Atlantic Deep Water, which travels sluggishly southward along the abyssal plains, eventually navigating past the Antarctic Circumpolar current into the Indian and Pacific basins. It can take between 1,000 and 1,500 years for a single parcel of water to complete this entire global planetary circuit.
Climate scientists remain acutely vigilant regarding Greenland ice sheet melt. Inflow of millions of tons of low-density freshwater could dilute surface salinity, inhibiting water from achieving the critical density threshold required to sink, potentially destabilizing temperate weather patterns across Western Europe.`,
      questions: [
        {
          id: 'lq-11',
          questionNumber: 11,
          type: 'note-completion',
          prompt: 'Thermohaline circulation is fundamentally driven by water density, which depends on temperature and _______.',
          options: ['salinity', 'depth', 'pressure', 'tides'],
          correctAnswer: 'salinity',
          explanation: 'The lecturer notes that density is "dictated by temperature and salinity."',
          transcriptEvidence: 'thermohaline flow is governed fundamentally by subtle differences in water density, dictated by temperature and salinity.',
        },
        {
          id: 'lq-12',
          questionNumber: 12,
          type: 'multiple-choice',
          prompt: 'Approximately how long does it take for a water parcel to complete the global ocean conveyor loop?',
          options: ['100 to 200 years', '500 to 800 years', '1,000 to 1,500 years', 'Over 5,000 years'],
          correctAnswer: '1,000 to 1,500 years',
          explanation: 'The lecturer states: "It can take between 1,000 and 1,500 years for a single parcel of water to complete this entire global planetary circuit."',
          transcriptEvidence: 'It can take between 1,000 and 1,500 years for a single parcel of water to complete this entire global planetary circuit.',
        },
      ],
    },
  ],
};
