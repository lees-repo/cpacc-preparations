// Domains and topics. Notes are plain-language summaries of the IAAP CPACC
// Body of Knowledge (2023), written for study, not copied from it.

export const DOMAINS = [
  { id: 1, short: 'Domain 1', name: 'Disabilities, challenges and assistive technologies', weight: 40, cls: 'c1', color: 'var(--d1)', pick: 'py' },
  { id: 2, short: 'Domain 2', name: 'Accessibility and universal design', weight: 40, cls: 'c2', color: 'var(--d2)', pick: 'pg' },
  { id: 3, short: 'Domain 3', name: 'Standards, laws and management strategies', weight: 20, cls: 'c3', color: 'var(--d3)', pick: 'pr' }
];

const t = (rows, head, cls = 'stack') => `<div class="tablewrap"><table class="${cls}"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row"${head[0] ? ` data-l="${head[0]}"` : ''}>${c}</th>` : `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const hook = s => `<div class="hook"><p><strong>Memory hook:</strong> ${s}</p></div>`;
const trap = items => `<div class="trap"><p><strong>Exam traps</strong></p><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;

export const TOPICS = [
/* ---------------- DOMAIN 1 ---------------- */
{ id: 'models', d: 1, code: '1A', title: 'Models of disability', html: `
<p class="lead">A model is a way of thinking about what disability is and where the problem sits. The BoK lists seven. None is fully right or wrong, and organisations usually mix them, mostly the medical and social models.</p>
<p><strong>One question separates them all: “Where is the problem?”</strong></p>
${t([
 ['Medical', 'In the person’s body', 'Disability comes from disease, injury or a health condition; the answer is treatment or cure by professionals. The wheelchair user can’t get in because of their legs, not the steps.', 'Deals with real health needs', 'Ignores barriers in society; people feel pitied, “broken”, pushed to fit a norm'],
 ['Social', 'In society and the environment', 'Society creates disability through barriers: steps, missing formats, attitudes. Remove the barriers and people take part equally. Disability is something a person experiences, not has.', 'Barriers are not inevitable and can be fixed. <strong>Closest to accessibility and universal design.</strong>', 'Can downplay the body; its political push can create opponents'],
 ['Biopsychosocial', 'Body + mind + society', 'Bio (body), psycho (thoughts, emotions, behaviour), social (work, family, money). George Engel, 1977. The WHO’s <strong>ICF (2002)</strong> is built on it.', 'Good for rehabilitation teams that need both views', 'May downplay medical needs; the ICF is complex'],
 ['Economic', 'In the ability to work', 'Disability measured by how it reduces productivity and what that costs the person, employer and state. Used to decide <strong>disability benefits</strong>. Linked to the charity model.', 'Recognises that people may need money support or workplace changes', 'Creates a stigmatising “needy” legal category; people just below the threshold get nothing'],
 ['Functional solutions', 'In limitations that can be solved', 'Find the functional limitation, then invent technology or methods to remove or reduce it. <strong>Accessibility professionals’ work fits here.</strong>', 'Practical and results-focused', 'Profit-driven products may be expensive or useless; tech focus misses social causes'],
 ['Social identity / cultural affiliation', 'Not a problem', 'Disability is part of identity and community. Strongest in <strong>Deaf culture</strong>, a close-knit language minority.', 'Full acceptance; disability as pride', 'People who don’t fit the group can feel excluded'],
 ['Charity', 'In the “unfortunate” person', 'People with disabilities need outside help; givers are benefactors. Related to the medical (individual problem) and economic (money) models.', 'Moves people to give help when it is truly needed', 'Condescending, creates pity, focuses on short-term needs']
], ['Model', 'Where is the problem?', 'Key idea', 'Strength', 'Weakness'])}
${hook('“<strong>M</strong>y <strong>S</strong>mart <strong>B</strong>rother <strong>E</strong>ats <strong>F</strong>ish <strong>S</strong>o <strong>C</strong>heerfully”: Medical, Social, Biopsychosocial, Economic, Functional solutions, Social identity, Charity.')}
${trap([
 '“Not in braille / no captions / only stairs” → <strong>social</strong> (the barrier is outside the person).',
 '“Cure, treatment, the person’s condition stops them” → <strong>medical</strong>.',
 '“Benefits, productivity, ability to work” → <strong>economic</strong>.',
 '“Pity, fundraising, unfortunate” → <strong>charity</strong>.',
 '“Deaf culture, pride, community” → <strong>social identity</strong>.',
 '“Invent a device to overcome the limitation” → <strong>functional solutions</strong>.',
 '“WHO ICF, rehabilitation team” → <strong>biopsychosocial</strong>.'
])}` },

{ id: 'senses', d: 1, code: '1B/1C', title: 'Visual, auditory and deaf-blind', html: `
<p class="lead">For every disability, know three things: what it is, what blocks people, and what helps them, in buildings and in technology.</p>
<h2>Words to know first</h2>
<ul>
<li><strong>Assistive technology (AT):</strong> a product, device or system that lets a person do a task they otherwise couldn’t. Also called adaptive technology. It doesn’t have to be digital: a cardboard communication board is AT.</li>
<li><strong>User agent:</strong> software that AT relies on, such as browsers, media players and plug-ins.</li>
<li><strong>Adaptive strategy:</strong> a change in how a person does a task, like changing display settings or moving closer to a speaker.</li>
<li><strong>Accessibility:</strong> designing so everyone gets equal access. The <strong>provider or owner</strong> is responsible for it.</li>
<li>Disabilities can be <strong>permanent</strong>, <strong>temporary</strong> (broken arm) or <strong>episodic</strong> (comes and goes).</li>
</ul>
<h2>Visual disabilities</h2>
${t([
 ['Blindness', 'From some vision loss to none. Some see light and dark or large shapes but can’t read text or recognise faces.', 'At least 2.2 billion people have vision impairment or blindness; at least 1 billion cases could have been prevented or are unaddressed. Main causes: uncorrected refractive errors and cataracts. Most are over 50.'],
 ['Low vision', 'Vision loss that glasses, contacts, medicine or surgery can’t fix and that affects daily tasks. Defined by <strong>function</strong>, not test numbers. Needs magnification and high contrast.', 'About 246 million (3.5%); about 90% of people with vision impairment live in low-income settings'],
 ['Color vision deficiency', 'Can’t tell some colours apart. <strong>Red-green</strong> is most common.', 'Red-green: 1 in 12 men, 1 in 200 women. Blue-yellow: under 1 in 10,000, equal in men and women']
], ['Type', 'What it is', 'Numbers'])}
<ul>
<li><strong>Barriers:</strong> no alternative formats (braille, digital), poor lighting, noise masking audio cues, non-tactile signs, obstacles in paths. Online: no text alternatives, text that can’t be resized, low contrast, no keyboard support, video without audio description, inconsistent navigation, no custom colour settings.</li>
<li><strong>Solutions:</strong> raised tactile floor tiles at platform edges and stairs, no low-hanging objects, clear walkways, braille on signs and lift buttons, tactile controls on flat appliances. Online: text alternatives, allow magnification, high contrast, never colour alone, consistent layout.</li>
<li><strong>AT:</strong> screen readers, audio description, screen magnifiers, large print, audio GPS (automated or remote human guide), apps that describe photos or read barcodes, colour filter software, canes, service animals.</li>
</ul>
<h2>Auditory disabilities</h2>
${t([
 ['Deaf', 'Total or near-total hearing loss. People born deaf often have <strong>sign language as their first language</strong>, so text is a second language. People who lose hearing later may never learn sign and prefer text.'],
 ['Hard of hearing (HOH)', 'Mild to severe loss with useful hearing left. Most use phones and hearing aids; an FM system may help.'],
 ['Central Auditory Processing Disorder (APD)', 'The ears work, but the <strong>brain</strong> struggles to interpret sound. Hard to follow speech in noise or find a sound’s source. Often confused with ADHD. About 5% of people.']
], ['Type', 'What it is'])}
<ul>
<li>About 430 million people have disabling hearing loss; about 750,000 people in the EU use sign language as their first language.</li>
<li><strong>Barriers:</strong> soft speakers with no microphone, no sign interpreter, background noise, several speakers at once, poor light for lip-reading. Online: voice-only interaction, video without captions or transcripts, players without caption settings.</li>
<li><strong>Solutions:</strong> sign language interpreters, <strong>CART</strong> or <strong>STTR</strong> live captioning, transcripts, flashing or pulsing visual alarms, quiet workspaces, <strong>audio induction loops</strong> with clear signs, good acoustics and lighting.</li>
<li><strong>AT:</strong> assistive listening systems, personal listening devices, hearing aids, cochlear implants, audio controls, haptic (vibration) alerts, visual alerts, text-to-speech, classroom sound field systems, noise-cancelling headphones.</li>
</ul>
<h2>Deaf-blindness</h2>
<ul>
<li>Both deafness and blindness, but most people keep some hearing or sight. <strong>Touch is the main way to communicate</strong>: braille for text and <strong>tactile sign language</strong> (feeling the signer’s hands).</li>
<li>0.2% to 2% of the world’s population.</li>
<li><strong>Barriers:</strong> no printed braille, wrong output to braille devices, no braille transcripts, no tactile interpreters.</li>
<li><strong>AT:</strong> screen reader with a <strong>refreshable braille display</strong>, printed braille, braille transcripts of audio and video, haptic alerts, cane, service animal, tactile navigation aids, Deaf-Blind communicator.</li>
</ul>
${trap(['Silent reading for a blind person → <strong>refreshable braille display</strong>.', 'Normal hearing but can’t make sense of speech → <strong>APD</strong>, not deafness.', 'Light grey text and pastel buttons → hardest for <strong>low vision</strong>.', 'Most vision impairment could be <strong>prevented</strong> with access to care (WHO).'])}` },

{ id: 'speech-mobility', d: 1, code: '1B/1C', title: 'Speech, language and mobility', html: `
<p class="lead"><strong>Speech</strong> is making sounds and saying words. <strong>Language</strong> is understanding and forming ideas in words, and also affects reading and writing.</p>
<h2>Speech and language disabilities</h2>
${t([
 ['Apraxia of speech', 'The person knows what to say, but the brain can’t <strong>plan</strong> the mouth movements'],
 ['Dysarthria', 'Can’t <strong>control the muscles</strong> used for speech'],
 ['Structural', 'The mouth’s structure affects speech, e.g. cleft lip and palate'],
 ['Organic speech sound disorder', 'Has a known motor, neurological, structural or sensory cause'],
 ['Functional speech sound disorder', '<strong>No known cause</strong>; errors in articulation (clear sounds) and phonology (sound patterns)'],
 ['Neurogenic mutism', 'No speech, caused by brain injury'],
 ['Psychogenic mutism', 'No speech for psychological reasons: <strong>elective</strong> (chooses not to speak), <strong>selective</strong> (wants to but can’t in some situations, from anxiety; 0.47–0.76% of people), <strong>total</strong> (doesn’t speak at all)'],
 ['Aphasia', 'A <strong>language</strong> disorder from brain damage, most often <strong>stroke</strong>. Affects speaking, understanding, reading and writing. At least 2 million people in the US']
], ['Condition', 'What it is'])}
<ul>
<li>Speech sound disorders: 5–25% of children, 1–2% of adults.</li>
<li><strong>Barriers:</strong> complex communication systems, not enough time, impatient listeners, no text alternative to speaking.</li>
<li><strong>Solutions:</strong> simple and multiple ways to communicate, patience, extra time, text-based options.</li>
<li><strong>AT:</strong> <strong>AAC devices</strong> (Augmentative and Alternative Communication), text-to-speech, speech-generating keyboards, electronic symbol boards, voice carryover, writing templates and word prediction, speech-to-text, speech practice apps.</li>
</ul>
<h2>Mobility, flexibility and body structure</h2>
${t([
 ['Fine motor / manual dexterity', 'Small hand and wrist movements: buttons, handwriting, keyboards. Affects older adults, people with autism or ADHD, and people with <strong>ataxia</strong> (loss of fine motor skill from stroke, cerebral palsy or MS)'],
 ['Ambulation', 'Ability to walk independently, with or without a device. About <strong>11% of US adults</strong> have a mobility disability'],
 ['Muscle fatigue', 'Overwhelming tiredness that makes voluntary tasks hard; weakness, cramps, weak grip'],
 ['Body size or shape', 'Disorders affecting stature or shape: dwarfism, acromegaly, rheumatoid arthritis, obesity']
], ['Type', 'What it is'])}
<ul>
<li><strong>Barriers:</strong> seating that is too small, controls out of reach, narrow doors and aisles, small round door knobs, small buttons, heavy doors, high counters, tables with no knee space, ATMs that need standing, steps and thresholds, body shaming. Online: only one input method, small touch targets close together.</li>
<li><strong>Solutions:</strong> level, wide entrances; wide, clear paths; big click targets with space between them; reachable objects for any size or posture.</li>
<li><strong>AT (physical):</strong> walkers, canes, crutches, wheelchairs, scooters, stair lifts, lifts, exoskeletons, grab bars, reachers, touch or voice light switches.</li>
<li><strong>AT (ICT):</strong> <strong>switch devices</strong> such as <strong>sip-and-puff</strong>, adaptive keyboards, voice control, <strong>eye tracking</strong>, speech-to-text, head wand, oversized mouse or trackball, adjustable displays.</li>
</ul>
${trap(['Plans words but mouth won’t follow → <strong>apraxia</strong>. Muscles weak → <strong>dysarthria</strong>. Can’t understand or form language → <strong>aphasia</strong>.', 'Eye gaze and switches support <strong>mobility</strong> disabilities.', 'AAC is for <strong>speech</strong> (producing communication), not hearing.'])}` },

{ id: 'cognitive', d: 1, code: '1B/1C', title: 'Cognitive, seizure and psychological', html: `
<p class="lead">AT for cognitive disabilities supports a <strong>mental function</strong> (attention, memory, perception, emotion, thinking, calculation), not a diagnosis. Stress and information overload hurt working memory for everyone.</p>
<h2>Cognitive disabilities</h2>
${t([
 ['Intellectual disability', 'Limits in reasoning and learning <strong>and</strong> in daily-life skills (conceptual, social, practical), starting <strong>in childhood</strong>. IQ usually below 70–75 (DSM-5). Some countries call this a learning disability.', 'About 200 million'],
 ['Dyslexia', 'Reading difficulty with normal intelligence: sounds, spelling, quick word recognition. 70–80% of people with reading difficulties likely have some dyslexia.', '5–10% (up to 17%); boys and girls equally'],
 ['Dyscalculia', 'Difficulty with quantities, maths facts, money, time, speed and distance', '3–6%'],
 ['Dysgraphia', 'Difficulty drawing or copying figures and graphs; can come with dyscalculia', ''],
 ['ADHD', 'Inattention and/or hyperactivity-impulsivity. Children need 6+ symptoms, adults 5+. 2–3 in 10 have attention problems only.', '2–7% of children, about 4% of adults'],
 ['Autism spectrum disorder', 'Difficulty with social communication plus repetitive behaviour, from childhood; three severity levels. <strong>Asperger’s is now part of ASD.</strong> Sensory sensitivity, trouble with non-literal language.', 'About 1 in 100'],
 ['Non-verbal learning disability', 'Strong vocabulary and memory, but weak social skills, abstract reasoning and coordination; trouble with change', 'About 1% of US children']
], ['Condition', 'What it is', 'Numbers'])}
<ul>
<li><strong>Barriers online:</strong> finding information, filling forms, managing <strong>passwords</strong>, understanding content and controls, keeping focus, clutter, <strong>time-outs</strong>. People without cognitive disabilities face these too, but may push through where others give up.</li>
<li><strong>Solutions:</strong> time to prepare, check understanding, quiet spaces, clear structure, <strong>plain language or easy-to-read</strong>. Buildings: easy-to-find rooms, simple routes, large clear signs, simple wayfinding. ICT: simple distraction-free design, text + audio + images, extra time, highlight what matters, personal settings.</li>
<li><strong>AT by function:</strong> attention → prompting, productivity and task apps; memory → reminders, <strong>password managers</strong>, form autocomplete; perception → direction-finding apps; emotion → mindfulness and anxiety apps; reading and writing → audiobooks, screen readers, word prediction, speech recognition; communication → AAC, synchronised speech and highlighting.</li>
</ul>
<h2>Seizure disabilities</h2>
<ul>
<li>A <strong>seizure</strong> is a sudden electrical disturbance in the brain. Two or more = <strong>epilepsy</strong>, about <strong>50 million</strong> people.</li>
<li><strong>Photosensitive epilepsy:</strong> seizures triggered by flashing or flickering light or patterns. <strong>16–25 flashes a second</strong> is most likely to trigger (some react to 3–60). About <strong>3%</strong> of people with epilepsy.</li>
<li><strong>Web solution:</strong> nothing flashes more than <strong>3 times in any one second</strong>, or flashes stay under the general and red flash thresholds.</li>
<li><strong>AT:</strong> reminder apps, seizure-detecting smartwatches with alerts or GPS, alert-button wearables, service animals, protective gear, flicker-free monitors, glare guards, non-glare glasses.</li>
</ul>
<h2>Psychological disabilities</h2>
<ul>
<li><strong>Anxiety disorders</strong> (generalised anxiety, panic, social anxiety, phobias): the <strong>most common</strong> mental health disorder, about 284 million people in 2017.</li>
<li><strong>Mood disorders:</strong> depression, <strong>bipolar</strong> (mania and depression, each lasting weeks; 19 million in 2019), seasonal affective disorder.</li>
<li><strong>Psychotic disorders</strong> such as <strong>schizophrenia</strong> (about 1 in 300): <strong>delusions</strong> (believing untrue things) and <strong>hallucinations</strong> (sensing things that aren’t there).</li>
<li><strong>Barriers:</strong> <strong>stigma</strong>, unaffordable or unavailable care, poor diagnosis, no support at school.</li>
<li><strong>Solutions:</strong> most cognitive solutions help. AT: mood and anxiety apps, memory aids, reminders, text-to-speech, voice recognition, noise monitors.</li>
</ul>
<h2>Multiple or complex disabilities</h2>
<ul>
<li>More than one disability at once. In the US, deaf-blindness has its <strong>own</strong> category, so it isn’t counted as “multiple”.</li>
<li>10–15% of people with disabilities have complex needs (UK, Australia).</li>
<li>AT: programmable keyboards, writing supports, communication aids, text-to-braille software.</li>
</ul>
${trap(['Cognitive AT is grouped by <strong>function</strong>, never by diagnosis.', 'Flashing GIFs → <strong>epilepsy</strong>, even if distractors use unfamiliar medical names.', 'Asperger’s is no longer a separate diagnosis.'])}` },

{ id: 'stats-etiquette', d: 1, code: '1D/1E', title: 'Statistics and etiquette', html: `
<h2>Disability statistics (1D)</h2>
<p><strong>Why statistics are hard to compare:</strong></p>
<ul>
<li>Census surveys rarely ask details about each disability.</li>
<li>Countries define disability differently.</li>
<li>Many people have more than one disability and fall between groups.</li>
</ul>
<p><strong>Why we still collect them:</strong> to show the size of an issue and to guide policy on health, social protection, housing, transport, culture, education and jobs. They answer how many people have disabilities, by type and age, how many work, their income, and how many live in poverty.</p>
${t([
 ['1.3 billion', 'People with significant disability, <strong>16%</strong> of the world, <strong>1 in 6</strong>'],
 ['Up to 20 years', 'Earlier death for some people with disabilities'],
 ['2×', 'Risk of depression, asthma, diabetes, stroke, obesity, poor oral health'],
 ['15×', 'How much harder inaccessible, unaffordable transport is'],
 ['About 15%', '“The world’s largest minority” (Domain 3)']
], ['Number', 'Meaning (WHO)'])}
<p>Health inequities come from stigma, discrimination, poverty, exclusion from education and work, and barriers in health systems.</p>
<h2>Disability etiquette (1E)</h2>
<ul>
<li>Speak <strong>directly to the person</strong>, not their companion or interpreter.</li>
<li>Don’t assume what they can or can’t do.</li>
<li><strong>Offer help only if asked</strong>, or ask first.</li>
<li>Respect their right to make their own decisions.</li>
<li>Respect personal space: <strong>never touch a wheelchair or equipment</strong> without permission.</li>
</ul>
${t([
 ['People-first', '“a person with a disability”', 'Most common recommendation. Used in the <strong>UN CRPD</strong> and by <strong>IAAP / G3ict</strong>. Avoids labels and stigma.'],
 ['Identity-first', '“a disabled person”, “a Deaf person”', 'Preferred by many self-advocates who see disability as part of identity']
], ['Language', 'Example', 'Notes'])}
${hook('When talking with or about a specific person, <strong>ask what they prefer</strong>. With no preference given, choose <strong>people-first</strong>.')}` },

/* ---------------- DOMAIN 2 ---------------- */
{ id: 'ud-accommodation', d: 2, code: '2A/2B', title: 'Universal design vs accommodation', html: `
<p class="lead">Universal design builds for as many people as possible from the start. An accommodation fixes a gap for one person afterwards.</p>
${t([
 ['For whom', 'As many people as possible', 'One person, case by case'],
 ['When', 'From the start of design', 'After, to make up for gaps in the main design'],
 ['Needs adapting?', 'No', 'Yes, a specific change or device'],
 ['Example', 'A level, wide main entrance', 'A keyboard bought for one employee with arthritis']
], ['', 'Universal design', 'Reasonable accommodation'])}
<p>UD does <strong>not</strong> remove the need for accommodations or AT. It <strong>reduces</strong> how many are needed.</p>
<h2>Related names for universal design</h2>
<ul>
<li><strong>Inclusive design</strong></li>
<li><strong>Design for All</strong>, used mainly in <strong>Europe</strong>. Standard: <strong>EN 17161:2019</strong>.</li>
<li><strong>Human-centred design</strong></li>
<li><strong>Life-span design</strong></li>
</ul>
<h2>Accessibility, usability, universal design</h2>
${t([
 ['Accessibility', 'People with disabilities get an <strong>equivalent</strong> experience without barriers or discrimination'],
 ['Usability', 'Ease of use and good experience, but may <strong>not</strong> consider disabilities'],
 ['Universal design', 'Includes <strong>everyone</strong> without naming a target group']
], ['Term', 'Focus'])}
<h2>Benefits of accessibility (2B)</h2>
<ul>
<li><strong>People:</strong> take part in education, work and social life; more independence.</li>
<li><strong>Families and society:</strong> independence, contributions from people of all abilities, cost savings, better places and technology for everyone.</li>
<li><strong>Organisations:</strong> diversity brings <strong>innovation</strong> and better problem-solving.</li>
<li><strong>Economy:</strong> excluding people with disabilities from work causes a <strong>loss of GDP</strong>.</li>
</ul>
${trap(['One named person + one specific fix → <strong>accommodation</strong>.', 'Built in from the start for everyone → <strong>universal design</strong>.', '“Design for All” is the <strong>European</strong> term.'])}` },

{ id: 'wcag-built', d: 2, code: '2C/2D', title: 'Web accessibility and the built environment', html: `
<h2>Web accessibility (2C)</h2>
<p>People with disabilities can <strong>perceive, understand, navigate, interact with and contribute to</strong> the web. It covers auditory, cognitive, neurological, physical, speech and visual disabilities.</p>
<p><strong>It also helps people without disabilities:</strong> small screens and new input modes, <strong>older people</strong>, <strong>temporary</strong> disabilities (broken arm, lost glasses), <strong>situational</strong> limits (bright sun, can’t play sound), and <strong>slow or expensive internet</strong>.</p>
<h3>WCAG: 4 principles, 13 guidelines</h3>
${t([
 ['Perceivable (4)', 'Text alternatives · Captions and other media alternatives · Adaptable (different presentations without losing meaning) · Distinguishable (easier to see and hear)'],
 ['Operable (5)', 'Keyboard accessible · Enough time · Seizures and physical reactions · Navigable · Input modalities beyond the keyboard'],
 ['Understandable (3)', 'Readable · Predictable · Input assistance (avoid and correct mistakes)'],
 ['Robust (1)', 'Compatible with current and future user tools, including AT']
], ['Principle', 'Guidelines'])}
${hook('<strong>POUR</strong>, and 4 + 5 + 3 + 1 = 13 guidelines. Robust = backward and forward compatibility.')}
<h2>The built environment (2D)</h2>
<ul>
<li>Goal: buildings, public spaces and transport that everyone can use. Need grows as populations age.</li>
<li>The <strong>7 UD principles were first made for buildings</strong> and still guide them.</li>
<li>Plan for all from the start: not doing so can cost <strong>more than the building itself</strong>.</li>
<li><strong>Minimum building standards = compliance</strong>, often only accommodation. <strong>Best-practice UD guidelines</strong> aim higher and include more people.</li>
<li>Focus areas: getting in and out (linked to <strong>safety and evacuation</strong>), moving around inside (furniture, facilities, signs, evacuation routes), and <strong>transport</strong> (routes, outdoor areas, vehicles). Rules vary by country.</li>
</ul>
${trap(['WCAG principle for compatibility with AT and future tools → <strong>Robust</strong>.', 'Flashing content is under <strong>Operable</strong> (seizures guideline).', 'Meeting minimum building code ≠ universal design.'])}` },

{ id: 'ud-principles', d: 2, code: '2E', title: 'The 7 principles of universal design', html: `
<p class="lead">Created in <strong>1997</strong> at <strong>North Carolina State University</strong> by a group led by architect <strong>Ronald Mace</strong>. The core belief: universal design is not a special extra for a minority; it is simply good design.</p>
${t([
 ['1. Equitable use', 'Same means of use for all: identical if possible, equivalent if not. <strong>No one segregated or stigmatised.</strong> Equal privacy, security and safety. Appealing to all.', 'One automatic main entrance for everyone, not a separate side door'],
 ['2. Flexibility in use', '<strong>Choice</strong> of methods; right or left hand; helps accuracy; adapts to the user’s pace', 'Scissors for either hand; video speed control'],
 ['3. Simple and intuitive use', 'No needless complexity; matches expectations; works for any literacy or language; info ordered by importance; prompts and feedback', 'Icons with words; a checkout progress bar'],
 ['4. Perceptible information', 'Essential info in <strong>several modes</strong> (pictures, words, touch); good contrast; legible; easy to describe; works with sensory AT', 'Lift buttons with numbers, braille and voice'],
 ['5. Tolerance for error', 'Arrange to reduce hazards; <strong>warnings</strong>; <strong>fail-safe</strong> features; discourage unconscious actions in tasks needing care', '“Undo send”; a kettle that switches itself off'],
 ['6. Low physical effort', 'Neutral body position; reasonable force; few repetitive actions; little sustained effort', 'Lever handles instead of round knobs'],
 ['7. Size and space for approach and use', 'Clear sight line and comfortable reach <strong>seated or standing</strong>; fits different hand and grip sizes; room for AT', 'Wide aisles; counters at two heights']
], ['Principle', 'What it means', 'Example'])}
${hook('“<strong>E</strong>very <strong>F</strong>ine <strong>S</strong>tudent <strong>P</strong>ays <strong>T</strong>o <strong>L</strong>earn <strong>S</strong>incerely”: Equitable, Flexible, Simple, Perceptible, Tolerance, Low effort, Size and space.')}
${trap(['“Choice” → Flexibility. “Not segregated” → Equitable.', '“Redundant modes, contrast” → Perceptible. “Warnings, undo” → Tolerance for error.', '“Force, repetition” → Low physical effort. “Seated or standing, reach” → Size and space.'])}` },

{ id: 'udl-ux', d: 2, code: '2F', title: 'UDL, usability and UX', html: `
<h2>Universal Design for Learning (UDL)</h2>
<p>From <strong>CAST</strong>. Based on cognitive science: give learners several ways to take in material, stay engaged, and show what they know. <strong>3 principles</strong>.</p>
${t([
 ['Multiple means of Engagement', '<strong>WHY</strong> of learning (motivation, affect)', 'Recruiting interest · sustaining effort and persistence · self-regulation'],
 ['Multiple means of Representation', '<strong>WHAT</strong> of learning (how content is presented)', 'Perception in different modes · language and symbols · comprehension (scaffolds)'],
 ['Multiple means of Action and Expression', '<strong>HOW</strong> of learning (showing knowledge)', 'Physical action and tools · expression and communication · executive functions']
], ['Principle', 'Question', 'Options teachers give'])}
${hook('<strong>Why, What, How</strong> = Engagement, Representation, Action and Expression. UD has 7 principles; UDL has 3.')}
<h2>Usability and user experience (UX)</h2>
<ul>
<li><strong>Usability</strong> = how easily someone can use a product and reach their goal. Users should become proficient easily, achieve goals easily, and relearn easily on return. <strong>Usability is one part of UX.</strong></li>
<li><strong>UX</strong> = every interaction: becoming aware of it, getting it, first and later use, trust and satisfaction.</li>
<li><strong>5 core areas of UX:</strong> usability, <strong>useful</strong> content, <strong>desirable</strong> (emotional bond), <strong>accessibility</strong>, <strong>credibility</strong> (trust, security, privacy).</li>
</ul>
<h2>User-centred design (UCD)</h2>
<ul>
<li>The user is at the centre of <strong>every stage</strong> of design and development.</li>
<li>Involve users from the start (research, testing).</li>
<li>Work <strong>iteratively</strong>: test after each stage.</li>
<li>Accessibility testing with users fits into these test cycles.</li>
</ul>` },

/* ---------------- DOMAIN 3 ---------------- */
{ id: 'intl-regional', d: 3, code: '3A/3B', title: 'International and regional instruments', html: `
<p class="lead">Learn laws in three levels: <strong>world → region → country</strong>. For each, know the name, year, level and main purpose.</p>
<p>A <strong>declaration</strong> is a framework with recommendations, not binding. A <strong>convention</strong> (treaty) is <strong>legally binding</strong> on countries that ratify it. Laws protect people with disabilities by giving rights to everyone, by banning discrimination (by name or as “other status”), or by addressing disability rights directly.</p>
<h2>International (3A)</h2>
${t([
 ['<span class="nw">1948</span>', 'Universal Declaration of Human Rights (UDHR)', 'No', 'First universal human rights for all; foundation for the CRPD. Disability <strong>not listed</strong> among protected groups.'],
 ['<span class="nw">1975</span>', 'UN Declaration on the Rights of Disabled Persons', 'No', 'Same civil and political rights; protection from exploitation and abuse. Accepted that some countries could do only a little.'],
 ['<span class="nw">2006</span>', 'UN Convention on the Rights of Persons with Disabilities (CRPD)', '<strong>Yes</strong>', '<strong>First binding international</strong> human rights treaty specifically for disability. From “objects” of charity to “<strong>subjects</strong>” with rights.'],
 ['<span class="nw">2013</span>', 'Marrakesh Treaty (WIPO)', 'Yes', 'Ends the “<strong>book famine</strong>”: a <strong>copyright exception</strong> so blind, visually impaired and print-disabled people and their organisations can make and share accessible copies, across borders, <strong>without permission</strong>.']
], ['Year', 'Instrument', 'Binding?', 'Remember'])}
<h3>CRPD details</h3>
<ul>
<li>Over 160 signed, over 180 ratified. The <strong>EU</strong> signed as a block; the EU and each member state ratified, so it reports at both levels.</li>
<li>States must promote, protect and monitor it. The <strong>Committee on the Rights of Persons with Disabilities</strong> reviews progress using a <strong>List of Issues</strong>; NGOs can send <strong>alternative reports</strong>.</li>
<li>Accessibility is a <strong>general principle in Article 3</strong>, detailed in <strong>Article 9</strong>. <strong>Article 8</strong> is awareness-raising.</li>
<li><strong>Article 9:</strong> buildings, roads, transport, schools, housing, medical facilities, workplaces, information and ICT, electronic and <strong>emergency services</strong>, in <strong>urban and rural</strong> areas. States must set <strong>minimum standards</strong>, make <strong>private providers</strong> serving the public consider accessibility, train stakeholders, provide <strong>braille and easy-to-read</strong> signs, provide <strong>live assistance</strong> (guides, readers, sign interpreters), promote internet access, and push accessible ICT <strong>early in design so it costs less</strong>.</li>
</ul>
<h2>Regional (3B)</h2>
<p>Regional treaties still matter: they address regional issues, fill gaps, strengthen enforcement, and allow complaints to <strong>regional human rights courts</strong>.</p>
${t([
 ['<span class="nw">1950</span>', 'Europe', 'European Convention on Human Rights (ECHR)', 'Civil and political rights; disability covered as “<strong>other status</strong>”; cases to the European Court of Human Rights'],
 ['<span class="nw">1961</span>', 'Europe', 'European Social Charter', 'Social and economic rights; right to <strong>independence, social integration, community life</strong>'],
 ['<span class="nw">1981</span>', 'Africa', 'African Charter on Human and Peoples’ Rights', 'Rights for all; doesn’t name disability but used against disability discrimination'],
 ['<span class="nw">1999</span>', 'Americas', 'Inter-American Convention on eliminating discrimination against persons with disabilities', 'Adopted in <strong>Guatemala</strong>. <strong>First regional binding treaty expressly banning disability discrimination</strong>, before the CRPD. Accessibility in <strong>Article III</strong>.'],
 ['<span class="nw">2000</span> (binding 2009)', 'EU', 'EU Charter of Fundamental Rights', 'Brings EU rights together; binding with the <strong>Treaty of Lisbon (Dec 2009)</strong>. <strong>Art. 21</strong> non-discrimination, <strong>Art. 26</strong> integration of persons with disabilities.'],
 ['<span class="nw">2018</span>', 'Africa', 'African Disability Rights Protocol (ADRP)', 'Adds to the CRPD: <strong>armed conflict, forced displacement, harmful practices</strong> (witchcraft, abandonment, ritual killings). Needs <strong>15</strong> ratifications; not in force as of mid-2023.']
], ['Year', 'Region', 'Instrument', 'Remember'])}
${hook('EU Charter: <strong>21</strong> = no discrimination, <strong>26</strong> = integration. CRPD: <strong>9</strong> = accessibility.')}
${trap(['UDHR and the 1975 Declaration are <strong>not binding</strong>; the CRPD is.', 'First <em>regional</em> binding disability treaty → <strong>Inter-American (1999)</strong>; first <em>international</em> → <strong>CRPD (2006)</strong>.', 'Marrakesh = <strong>copyright</strong>, not web accessibility.'])}` },

{ id: 'national', d: 3, code: '3C', title: 'National and provincial laws', html: `
<p class="lead">Since the 1990s, laws moved from <strong>welfare</strong> (benefits) to <strong>anti-discrimination and equality</strong> (rights). The drivers: the shift from the medical to the social model, and the CRPD.</p>
<h2>Two legal approaches</h2>
${t([
 ['Reasonable accommodation', 'Equal treatment <strong>case by case</strong> for one person, unless it is a <strong>disproportionate burden</strong>', 'EU Employment Equality Directive (2000)'],
 ['Accessibility', 'Requirements apply to everyone, whatever their disability status', 'US Section 508 (Rehabilitation Act, 1973)']
], ['Approach', 'Meaning', 'Example'])}
<h2>Laws in the BoK</h2>
${t([
 ['<span class="nw">1973</span>', 'USA', 'Rehabilitation Act, Section 508', 'Federal agencies’ electronic and information technology must give people with disabilities <strong>comparable</strong> access'],
 ['<span class="nw">1990</span>', 'USA', 'Americans with Disabilities Act (ADA)', '<strong>Civil rights</strong> law: employment, public accommodations, transport, state and local government services, telecoms. Covers people who have a disability, have a <strong>record</strong> of one, or are <strong>regarded as</strong> having one.'],
 ['<span class="nw">2000</span>', 'EU', 'Employment Equality Directive', 'Bans disability discrimination at <strong>work</strong>; requires reasonable accommodation. A wider 2008 directive outside work was proposed but <strong>never adopted</strong>.'],
 ['<span class="nw">2001</span>', 'Canada (Ontario)', 'Ontarians with Disabilities Act', '<strong>Provincial</strong>. Equal opportunity; <strong>no new barriers</strong> and remove existing ones; disability rises as the population <strong>ages</strong>; every sector and person is responsible.'],
 ['<span class="nw">2010</span>', 'UK (England, Scotland, Wales)', 'Equality Act 2010', '<strong>Combined</strong> many anti-discrimination laws. <strong>9 protected characteristics</strong>. Limits employers asking applicants about health.']
], ['Year', 'Where', 'Law', 'Remember'])}
<h3>UK Equality Act</h3>
<p><strong>9 protected characteristics:</strong> age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, sexual orientation.</p>
<ul>
<li><strong>Direct discrimination:</strong> treated worse because of the disability.</li>
<li><strong>Discrimination arising from disability:</strong> treated worse because of something that results from the disability.</li>
<li><strong>Indirect discrimination:</strong> a rule for everyone that disadvantages disabled people.</li>
</ul>
<p><strong>EU health care:</strong> member state laws fall into four groups: ban discrimination and require accommodation; only ban discrimination; only require accommodation; neither.</p>
<p><strong>Further reading in the BoK:</strong> India’s Rights of Persons with Disabilities Act 2016, France’s 2005 equal opportunity law, Korea’s anti-discrimination act.</p>
${trap(['“Case by case… disproportionate burden” → <strong>reasonable accommodation</strong>.', 'Ontario’s 2001 law is <strong>provincial</strong>, not national.', '“Regarded as having a disability” → <strong>ADA</strong>.'])}` },

{ id: 'ict-laws', d: 3, code: '3D/3E', title: 'Sector, procurement and ICT laws', html: `
<h2>Sector laws (3D)</h2>
${t([
 ['USA', 'CVAA (2010)', '<strong>Communications and video</strong>: updates 1980s–90s laws for digital, broadband and mobile'],
 ['USA', 'Air Carrier Access Act (1986)', '<strong>Air travel</strong>: bans discrimination; all US airlines and foreign airlines flying to or from the US'],
 ['USA', 'Air Carrier Access Amendments Act (2017 bill)', 'Would have required aircraft designed for accessibility and stronger enforcement. <strong>Introduced but never passed</strong>; some measures went into the FAA Reauthorization Act of 2018. The BoK includes it to show where the law is heading.'],
 ['EU', 'Audiovisual Media Services Directive (2010/13/EU)', '<strong>TV and on-demand</strong>: continuously and progressively more accessible; accessible <strong>emergency information</strong>; action plans encouraged'],
 ['EU', 'European Electronic Communications Code (2018/1972)', '<strong>Telecoms</strong>: accessible contract summaries and service info, accessible emergency and child helplines, affordable equipment'],
 ['EU', 'eIDAS Regulation (2014)', '<strong>Electronic ID and trust services</strong>, e.g. electronic signatures, must be accessible']
], ['Where', 'Law', 'Sector and point'])}
<h2>Procurement laws (3D)</h2>
<ul>
<li><strong>EU Public Procurement Directive 2014/24/EU:</strong> for anything used by people, technical specifications <strong>must</strong> consider accessibility or design for all (use existing EU accessibility rules where they exist). Accessibility <strong>may</strong> count in scoring bids; suppliers who broke accessibility rules <strong>can be excluded</strong>; e-procurement should be accessible. Utilities, transport and concessions directives are similar.</li>
<li><strong>US Federal Acquisition Regulation (FAR):</strong> applies <strong>Section 508</strong> when agencies <strong>buy</strong> ICT; staff and public get comparable access.</li>
</ul>
<h2>ICT laws and enforcement (3E)</h2>
<h3>United States</h3>
<ul>
<li>Federal, state and local government sites follow <strong>Section 508</strong>, based on <strong>WCAG 2.0</strong>.</li>
<li><strong>ADA Title III</strong> (places of public accommodation) covers e-commerce, organisation websites and public apps. No technical web standard for private businesses, but they <strong>can be sued</strong>.</li>
<li>Enforced by the <strong>Department of Justice Civil Rights Division</strong> and, for education, the <strong>Department of Education Office for Civil Rights</strong>, through <strong>consent decrees and settlements</strong>.</li>
</ul>
<h3>European Union</h3>
${t([
 ['Reference', 'Directive 2016/2102, applied from Sept 2019', 'Adopted 2019, rules apply from 2025'],
 ['Who', '<strong>Public sector</strong> bodies', '<strong>Private businesses</strong> (not micro-enterprises)'],
 ['What', 'Websites and mobile apps', 'Key products and services'],
 ['Must have', 'Accessible site or app, <strong>accessibility statement</strong>, <strong>feedback mechanism</strong>, <strong>link to enforcement</strong>', 'Accessible products and services'],
 ['Standard', 'EN 301 549 (Annex A)', 'Revised EN 301 549 plus new standards'],
 ['Enforcement', 'Member states', 'Member states; NGOs and authorities can go to court for a person; penalties']
], ['', 'Web Accessibility Directive', 'European Accessibility Act'])}
<p><strong>EAA list:</strong> computers and operating systems, ATMs, ticketing and check-in machines, smartphones, digital TV equipment, telephony, audiovisual media access, passenger transport (air, bus, rail, water), consumer banking, e-books, e-commerce.</p>
<h3>EN 301 549</h3>
<ul>
<li>A <strong>voluntary harmonised European standard</strong>. Following <strong>Annex A</strong> gives a <strong>presumption of conformity</strong> with the Web Accessibility Directive. Using another standard means proving compliance yourself.</li>
<li>Aligns with <strong>WCAG 2.1</strong> and extends it to <strong>documents and mobile apps</strong>; adds <strong>biometrics, two-way voice, documentation, support services</strong>.</li>
<li>Written for <strong>all ICT</strong>, not just the web. It is the ICT-specific item in lists that mix treaties and laws.</li>
</ul>
<p><strong>Other EAA standards:</strong> non-ICT product information, support services (help desks, call centres, relay, training), emergency communications (including <strong>112</strong>), revised <strong>EN 17210</strong> (built environment), revised <strong>EN 17161</strong> (Design for All).</p>
${trap(['Public sector websites in the EU → <strong>WAD</strong>; private products and services → <strong>EAA</strong>.', 'Section 508 standards are based on <strong>WCAG 2.0</strong>; EN 301 549 aligns with <strong>WCAG 2.1</strong>.', 'The WAD does not require <em>buying</em> accessible solutions, unlike the US approach.'])}` },

{ id: 'organisation', d: 3, code: '3F', title: 'Accessibility in the organisation', html: `
<p class="lead">Accessibility must be a <strong>program, not a project</strong>: ongoing and strategic.</p>
<h2>W3C WAI: four phases</h2>
${t([
 ['1. Initiate', 'Learn the basics · explore the current environment · set objectives · <strong>develop the business case</strong> · raise awareness · gather support'],
 ['2. Plan', '<strong>Create an accessibility policy</strong> · assign responsibilities · budget and resources · review environment and websites · monitoring framework · engage stakeholders'],
 ['3. Implement', 'Build skills · integrate goals into policies · assign tasks · <strong>evaluate early and regularly</strong> · prioritise issues · track and share progress (quick wins)'],
 ['4. Sustain', 'Monitor websites · engage stakeholders · <strong>track standards and legislation</strong> · adapt to new technology · incorporate user feedback']
], ['Phase', 'Steps'])}
${hook('“<strong>I</strong> <strong>P</strong>lan <strong>I</strong>n <strong>S</strong>ummer”: Initiate, Plan, Implement, Sustain.')}
<h2>European Agency guidelines: Policy → Plan → Practice</h2>
<ul>
<li><strong>Policy:</strong> long-term strategy covering all disability; <strong>procurement policy</strong>; published <strong>accessibility statement</strong>.</li>
<li><strong>Plan:</strong> detailed, ambitious but realistic, in small steps; a responsible person or team with authority and resources.</li>
<li><strong>Practice:</strong> pilot; awareness training for all staff; tool training for content specialists; style guides and templates; update processes; give requirements to outside providers; <strong>test before publishing</strong>.</li>
</ul>
<h2>Maturity models</h2>
<p>Both have five levels, but <strong>Defined and Repeatable swap places</strong>.</p>
${t([
 ['1', '<strong>Informal</strong>: no documentation or process', '<strong>Initial</strong>: ad hoc, unpredictable'],
 ['2', '<strong>Defined</strong>: documented but not actioned, or done once', '<strong>Repeatable</strong>: policies in place; practised, documented, enforced, trained, measured'],
 ['3', '<strong>Repeatable</strong>: established and done consistently', '<strong>Defined</strong>: standard processes across the organisation'],
 ['4', '<strong>Managed</strong>: monitored and improved; business as usual', '<strong>Managed</strong>: quantitative quality goals'],
 ['5', '<strong>Best practice</strong>: innovate, improve, share', '<strong>Optimizing</strong>: continuous improvement, preventing defects']
], ['Level', 'Business Disability Forum model', 'Capability Maturity Model (Carnegie Mellon, adapted)'])}
<ul>
<li>BDF model: a <strong>self-assessment</strong> tied to the <strong>Accessible Technology Charter</strong> (<strong>10 commitments</strong>), which organisations sign publicly.</li>
<li>CMM: first made for <strong>software development</strong>.</li>
</ul>
<h2>Other management topics</h2>
<ul>
<li><strong>Champions:</strong> role models from key areas who build the vision, lead adoption of a maturity model, sustain commitment, and make accessibility part of every process.</li>
<li><strong>Evaluation:</strong> test early and often; “<strong>born accessible</strong>”; reusable accessible components; formative, summative and continuous evaluation; include <strong>people with disabilities</strong>; tools plus <strong>human evaluation</strong>; outside experts until you build in-house skill.</li>
<li><strong>Hiring people with disabilities:</strong> inclusion statement in job posts, accessible career site, disability job boards and fairs, accessible facilities, reasonable accommodations including AT, trained managers.</li>
<li><strong>Hiring accessibility specialists:</strong> define skills (HTML, CSS, JS, testing tools, keyboard and screen reader testing, accessible documents, WCAG, PDF/UA); post on the IAAP Career Center, a11yjobs, professional groups.</li>
<li><strong>Communications:</strong> standards, people-first and plain language training, accessible documents and sites, captions and descriptions.</li>
<li><strong>Legal and PR:</strong> know the laws, assess liability, follow an ICT accessibility plan and document conformance. <strong>PR checks with legal or compliance before publishing accessibility claims.</strong></li>
<li><strong>Procurement:</strong> <strong>verify</strong> vendor claims, check vendor expertise, put accessibility <strong>in the contract</strong>, review vendor roadmaps, use buying power to influence vendors.</li>
</ul>
${trap(['“Innovate and share best practice” → the top level (BDF 5 / CMM Optimizing).', '“Processes beginning to be established” → a low level, not mature.', 'Creating an accessibility policy is in the <strong>Plan</strong> phase; the business case is in <strong>Initiate</strong>.'])}` }
];

export const topicById = id => TOPICS.find(x => x.id === id);
export const domainOf = tp => DOMAINS.find(d => d.id === tp.d);
