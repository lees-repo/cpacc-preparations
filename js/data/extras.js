// "Go deeper" notes from the resources IAAP lists on its CPACC page
// (W3C WAI pages, 100 Days of A11y, Derek Mei's study guide).
// They go beyond the BoK text, because exam questions sometimes do too.

const t = (rows, head) => `<div class="tablewrap"><table class="stack"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" data-l="${head[0]}">${c}</th>` : `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const src = links => `<p class="srcs"><strong>Sources:</strong> ${links.map(([n, u]) => `<a href="${u}">${n}</a>`).join(' · ')}</p>`;

const W3C_PEOPLE = ['W3C: How People with Disabilities Use the Web', 'https://www.w3.org/WAI/people-use-web/'];
const D100 = u => ['100 Days of A11y', u];

export const EXTRAS = {
models: `
<p>The BoK lists seven models; some study guides, such as 100 Days of A11y, teach six because they fold the charity model into the medical one. Learn all seven for the exam.</p>
<ul>
<li><strong>Disability rights slogan:</strong> “Nothing about us without us”: people with disabilities must be involved in decisions and design that affect them. It reflects the social and rights-based view.</li>
<li><strong>Medical vs social in one line:</strong> the medical model asks “What is wrong with the person?”; the social model asks “What is wrong with the environment?”</li>
</ul>

<h3>Impairment vs disability</h3>
<p>Many sources separate <strong>impairment</strong> (a difference in the body or mind, which may have a biological cause) from <strong>disability</strong> (what happens when that person meets inaccessible structures and attitudes). The social model is built on this split. In practice, the medical and social models are two ends of a spectrum: medical leads to <strong>segregated, specialised</strong> solutions; social leads to <strong>integrated, mainstream</strong> ones.</p>
<h3>Other model names you may meet</h3>
<p>Outside the BoK, writers use many more model names. Most fit under one of the seven:</p>
${t([
 ['Medical', 'Biomedical; Expert or professional (professionals decide, disabled people are passive); Sick role'],
 ['Social', 'Human rights model (law as the basis for change); Social adapted; Relational; Diversity'],
 ['Social identity', 'Minority model (disability as a minority group, like race or gender); Affirmation model (disability identity as positive)'],
 ['Functional solutions', 'Market or consumer model (disabled people as customers); Empowering model'],
 ['Charity and older views', 'Religious or moral model (disability as punishment or personal failing); Tragedy model']
], ['Main model', 'Related names'])}
<p>The <strong>human rights model</strong> is the one behind the CRPD. The shift from medical to social thinking happened alongside <strong>deinstitutionalisation</strong>: moving people out of institutions and into the community.</p>
${src([D100('https://100daysofa11y.com/2019/11/08/theoretical-models-of-disability/'), ['Derek Mei: Full CPACC study guide', 'https://www.youtube.com/watch?v=a01vcZMTJqU'], ['ChelseA11y: Models of disability', 'https://chelsea11y.com/cpacc/1a.html']])}`,

senses: `
<h3>Eye conditions you may see in answer options</h3>
<p>Official sample questions use condition names that the BoK doesn’t explain, such as <strong>protanomaly</strong> and <strong>retinitis pigmentosa</strong>. Know roughly what each affects.</p>
${t([
 ['Cataracts', 'Clouding of the lens; blurry, hazy, faded vision. A leading cause of vision impairment worldwide.'],
 ['Glaucoma', 'Damage to the optic nerve, usually losing side (peripheral) vision first.'],
 ['Macular degeneration', 'Loss of <strong>central</strong> vision; reading and recognising faces get hard. Common with age.'],
 ['Diabetic retinopathy', 'Damage to the retina from diabetes; patchy, blurred vision.'],
 ['Retinitis pigmentosa', 'Inherited; loss of night and <strong>peripheral</strong> vision, leading to “tunnel vision”.'],
 ['Hemianopia', 'Loss of half the visual field, often after a stroke.'],
 ['Retinal detachment', 'Retina pulls away; shadows or loss in the visual field.']
], ['Condition', 'What it affects'])}
<h3>Types of colour vision deficiency</h3>
${t([
 ['Protanopia / protanomaly', 'Red-green: missing / weak <strong>red</strong> cones'],
 ['Deuteranopia / deuteranomaly', 'Red-green: missing / weak <strong>green</strong> cones (the most common type)'],
 ['Tritanopia / tritanomaly', 'Blue-yellow: missing / weak <strong>blue</strong> cones; rare'],
 ['Achromatopsia', 'No colour vision at all (sees in greys); very rare']
], ['Type', 'Meaning'])}
<p>Memory hook: <strong>prot- = first (red), deuter- = second (green), trit- = third (blue)</strong>. “-opia” means missing; “-omaly” means weak.</p>
<h3>Legal definitions (US)</h3>
<ul>
<li><strong>Legally blind:</strong> visual acuity of 20/200 or worse in the better eye with correction, or a visual field of 20 degrees or less.</li>
<li><strong>Low vision:</strong> often defined as 20/70 or worse in the better eye with correction.</li>
<li>Most legally blind people still have some vision.</li>
</ul>
<h3>Tools named by W3C</h3>
${t([
 ['Screen reader', 'Turns on-screen content into speech or braille; can list headings and links', 'Blind, deaf-blind'],
 ['Refreshable braille display', 'Pins rise and fall to show a line of braille', 'Blind, deaf-blind'],
 ['Voice browser', 'Reads web content aloud; like a screen reader but for the web only', 'Blind, low vision'],
 ['Screen magnifier', 'Enlarges part of the screen, sometimes with speech', 'Low vision'],
 ['Captions (subtitles)', 'Text of speech and important sounds, in sync', 'Deaf, hard of hearing'],
 ['Transcripts', 'Text of speech plus descriptions of important audio and visuals', 'Deaf, deaf-blind, many others'],
 ['Sign language', 'A full visual language; not every Deaf person knows it', 'Deaf'],
 ['Auditory, tactile and visual notifications', 'Alerts by sound, vibration or flashing', 'Deaf, hard of hearing, blind, deaf-blind'],
 ['OCR (optical character recognition)', 'Turns printed or image text into readable text', 'Blind, low vision, dyslexia']
], ['Tool', 'What it does', 'Main users'])}
${src([W3C_PEOPLE, ['W3C: Perception tools', 'https://www.w3.org/WAI/people-use-web/tools-techniques/perception/'], D100('https://100daysofa11y.com/2019/11/15/types-of-disabilities-part-1/')])}`,

'speech-mobility': `
<h3>More speech conditions</h3>
<ul>
<li><strong>Stuttering:</strong> repeated or prolonged sounds and blocks in the flow of speech.</li>
<li><strong>Cluttering:</strong> speech that is too fast or irregular, so words run together.</li>
<li>Causes include stroke, cancer and brain injury. Many users rely on AAC, and may have other disabilities too.</li>
<li><strong>Online barrier:</strong> voice-only customer service, live chat by voice only, webinars with no text option. Always offer a text channel.</li>
</ul>
<h3>Conditions behind mobility disabilities</h3>
${t([
 ['Spinal cord injury', 'Traumatic; may cause paralysis of the legs (paraplegia) or all four limbs (quadriplegia / tetraplegia)'],
 ['Cerebral palsy (CP)', 'From birth or early childhood; affects movement, muscle tone and coordination; may also affect speech'],
 ['Muscular dystrophy (MD)', 'Inherited; muscles weaken over time'],
 ['Multiple sclerosis (MS)', 'Affects nerves; symptoms can come and go (episodic): fatigue, tremor, weakness'],
 ['Parkinson’s disease', 'Tremor, stiffness, slow movement'],
 ['ALS (motor neurone disease)', 'Progressive loss of muscle control, often including speech'],
 ['Arthritis (including rheumatoid)', 'Painful, stiff joints; grip and fine movement are hard']
], ['Condition', 'Effect'])}
<h3>Input tools named by W3C</h3>
${t([
 ['Alternative keyboards', 'Large-key, one-handed or programmable keyboards'],
 ['On-screen keyboard', 'A virtual keyboard used with a pointer, switch or touch'],
 ['Switch access / sip-and-puff', 'One or more switches, operated by hand, head, foot or breath, scan through options'],
 ['Head wand / mouth stick', 'A stick worn on the head or held in the mouth to press keys or touch screens'],
 ['Eye tracking (eye gaze)', 'Moves the pointer with eye movement; clicks by blinking or dwelling'],
 ['Speech recognition', 'Voice commands and dictation instead of keyboard and mouse'],
 ['Keyboard and mouse filters', 'Ignore tremors and unintended repeated keys'],
 ['Sticky keys', 'Press shortcut keys one at a time instead of together'],
 ['Word prediction and accelerators', 'Suggest words and shortcuts to cut typing effort']
], ['Tool', 'What it does'])}
${src([['W3C: Input tools', 'https://www.w3.org/WAI/people-use-web/tools-techniques/input/'], D100('https://100daysofa11y.com/2019/11/15/types-of-disabilities-part-1/'), D100('https://100daysofa11y.com/2019/11/19/types-of-disabilities-part-2/')])}`,

cognitive: `
<h3>Other cognitive conditions</h3>
<ul>
<li><strong>Down syndrome:</strong> a genetic condition that usually includes intellectual disability.</li>
<li><strong>Dementia and Alzheimer’s disease:</strong> progressive loss of memory and thinking, mostly in older age.</li>
<li><strong>Traumatic brain injury (TBI):</strong> brain damage from an accident; can affect memory, attention and language. Acquired in life, so it is not classed as intellectual disability.</li>
</ul>
<h3>Specific online barriers</h3>
<ul>
<li><strong>Dyslexia:</strong> CAPTCHAs, justified text with uneven spacing, letters that look alike (b, d, p, q), time limits. Helps: readable fonts, read-aloud, extra time, spelling and grammar tools, alternatives to text CAPTCHAs.</li>
<li><strong>Dyscalculia:</strong> charts and graphs with no data table, calculations, telling left from right in diagrams. Helps: data tables or text descriptions, on-screen calculators, extra time. Dyscalculia is a brain-based learning difference, not maths anxiety.</li>
<li><strong>General cognitive:</strong> complex multi-step tasks, unclear error messages. Helps: saving progress, short steps, clear errors, blocking animations.</li>
</ul>
<h3>Presentation tools named by W3C</h3>
${t([
 ['Reading assistants', 'Change fonts and spacing, read aloud with highlighting, link to glossaries', 'Dyslexia and reading difficulties'],
 ['Easy-to-read text', 'Simplified summaries of complex text', 'Intellectual and learning disabilities'],
 ['Progressive disclosure', 'Shows only what a task needs right now', 'People easily overloaded'],
 ['Reduced interface / reading mode', 'Hides side content and distractions', 'Attention and learning disabilities'],
 ['Pop-up and animation blockers', 'Stop or pause pop-ups and animations', 'People distracted by movement'],
 ['Symbols', 'Icons standing for words or concepts', 'People who find reading or writing hard']
], ['Tool', 'What it does', 'Main users'])}
<h3>Schizophrenia symptoms</h3>
<p><strong>Positive</strong> symptoms are added experiences (hallucinations, delusions); <strong>negative</strong> symptoms are things taken away (low motivation, flat mood, withdrawal). Anxiety disorders also include PTSD and OCD.</p>

<p><strong>Not all epilepsy is photosensitive.</strong> Only about 3% of people with epilepsy have seizures triggered by flashing light, but the 3-flashes rule protects all of them.</p>
${src([['W3C: Presentation tools', 'https://www.w3.org/WAI/people-use-web/tools-techniques/presentation/'], D100('https://100daysofa11y.com/2019/11/19/types-of-disabilities-part-2/')])}`,

'stats-etiquette': `
<h3>Older people (W3C)</h3>
<p>Ageing brings changes that overlap with disability needs, so accessible sites also serve the growing older market. WCAG covers most of their needs.</p>
${t([
 ['Vision', 'Less contrast sensitivity, weaker colour perception, trouble focusing up close'],
 ['Hearing', 'Trouble with high-pitched sounds and separating speech from background music'],
 ['Physical', 'Less dexterity and fine motor control; small targets and mouse use get hard'],
 ['Cognitive', 'Shorter short-term memory, harder to concentrate, easily distracted']
], ['Area', 'Typical changes'])}
<h3>More etiquette points</h3>
<ul>
<li>A service animal is working: don’t pet or distract it.</li>
<li>For a person who is blind, identify yourself and say when you leave.</li>
<li>For a person with a speech disability, be patient, don’t finish their sentences, and ask them to repeat if needed.</li>
<li>Sit at eye level for longer conversations with a wheelchair user.</li>
<li>Avoid words like “suffers from”, “wheelchair-bound”, “victim of”, “handicapped”.</li>
</ul>
${src([['W3C: Web Accessibility and Older People', 'https://www.w3.org/WAI/older-users/'], D100('https://100daysofa11y.com/2019/11/25/disability-etiquette/')])}`,

'ud-accommodation': `
<h3>Five accessibility myths</h3>
${t([
 ['It helps only a small minority', 'It helps everyone: mobile users, older people, temporary and situational limits, search engines'],
 ['It’s a one-time project', 'It’s an ongoing requirement, like security or performance'],
 ['Do it at the end', 'Building it in from the start is far cheaper than <strong>retrofitting</strong>'],
 ['It’s hard and expensive', 'Ongoing practice is affordable; lawsuits and reputation damage cost more'],
 ['It’s ugly', 'Alt text, semantics, keyboard support, captions and labels don’t limit good design']
], ['Myth', 'Reality'])}
<p><strong>Retrofitting</strong> = adding accessibility to an existing design afterwards. It takes more time and money than designing it in.</p>
<h3>The business case (W3C)</h3>
<ul>
<li>Better experience and satisfaction for everyone, on any device.</li>
<li>Stronger brand, more innovation, wider market reach (including older people).</li>
<li>Legal requirements in many places.</li>
<li>Access to information and communication technology is a basic human right under the CRPD.</li>
</ul>
${src([D100('https://100daysofa11y.com/2019/12/17/5-accessibility-myths/'), ['W3C: Introduction to Web Accessibility', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/']])}`,

'wcag-built': `
<h3>The essential components of web accessibility (W3C)</h3>
<p>Accessibility depends on <strong>seven components working together</strong>:</p>
${t([
 ['Content', 'Text, images, sounds and the code that structures them'],
 ['User agents', 'Browsers and media players'],
 ['Assistive technologies', 'Screen readers, alternative keyboards, switches and more'],
 ['Users', 'Their knowledge, experience and adaptive strategies'],
 ['Developers', 'Designers, coders and authors, including people with disabilities'],
 ['Authoring tools', 'Software that creates content (CMS, editors, social platforms)'],
 ['Evaluation tools', 'Accessibility checkers, validators']
], ['Component', 'Meaning'])}
<h3>Which W3C guideline covers which component</h3>
${t([
 ['WCAG', 'Web Content Accessibility Guidelines', 'Content'],
 ['ATAG', 'Authoring Tool Accessibility Guidelines', 'Authoring tools: the tool itself is accessible, and it helps authors make accessible content'],
 ['UAAG', 'User Agent Accessibility Guidelines', 'Browsers, media players, some AT aspects'],
 ['WAI-ARIA', 'Accessible Rich Internet Applications', 'Dynamic content and custom controls']
], ['Guideline', 'Full name', 'Covers'])}
<p><strong>Implementation cycle:</strong> when one component supports a feature, others follow; when one is weak, others often won’t bother, and workarounds cost much more effort. Example: alt text needs HTML to define it, developers to write it, authoring tools to make it easy, evaluation tools to check it, and browsers and AT to present it.</p>
<h3>Mobile users and people with disabilities share barriers</h3>
<ul>
<li>Small screens ≈ screen magnifier users: both see part of the page at a time.</li>
<li>Noisy or quiet places ≈ Deaf users: both need captions.</li>
<li>Images turned off to save data ≈ blind users: both need text alternatives.</li>
<li>Small keypads ≈ motor disabilities: both struggle with text entry.</li>
<li>Bright sunlight or limited screens ≈ colour-blind users: both miss colour-only information.</li>
</ul>

<h3>WCAG 2.2 at a glance</h3>
<ul>
<li>Published <strong>October 2023</strong>; added <strong>9 new success criteria</strong>, such as Focus Not Obscured, Dragging Movements, Target Size (Minimum, 24 by 24 CSS pixels), Consistent Help, Redundant Entry and Accessible Authentication.</li>
<li>Three conformance levels: <strong>A</strong> (minimum), <strong>AA</strong> (the level most laws require), <strong>AAA</strong> (highest; not required for whole sites).</li>
<li>The CPACC tests WCAG <strong>structure</strong> (principles, guidelines, levels), not how to code or test each criterion.</li>
</ul>
${src([['W3C: Essential Components', 'https://www.w3.org/WAI/fundamentals/components/'], ['W3C: Shared experiences', 'https://www.w3.org/WAI/standards-guidelines/shared-experiences/']])}`,

'ud-principles': `
<p>Exam questions often give a <strong>real object</strong> and ask which principle it shows. Practise by spotting principles around you: lift buttons, door handles, ticket machines, kettles, ATMs.</p>
${t([
 ['Automatic doors; ramps used by everyone at the main entrance', 'Equitable use'],
 ['Adjustable desk; captions you can turn on or off; voice or touch input', 'Flexibility in use'],
 ['Clear icons with labels; a consistent “next” button', 'Simple and intuitive use'],
 ['Tactile paving; audible crossing signals; high-contrast signs', 'Perceptible information'],
 ['Confirmation before deleting; a guard on a power tool', 'Tolerance for error'],
 ['Touch-sensor taps; power doors; light switches with large rockers', 'Low physical effort'],
 ['Wide parking spaces; turning space in toilets; counters at two heights', 'Size and space for approach and use']
], ['Example', 'Principle'])}
<p>Some sources talk about “<strong>Universal Design 2.0</strong>” for the physical world, which adds people’s social and wellness needs to the original seven principles.</p>
${src([D100('https://100daysofa11y.com/2019/12/10/accessibility-principles-for-the-physical-world/')])}`,

'udl-ux': `
<ul>
<li>Pairing words with images when introducing a new term → <strong>Representation</strong>.</li>
<li>Letting learners choose topics, tools or reward → <strong>Engagement</strong>.</li>
<li>Self-assessment and reflection → <strong>Engagement</strong> (self-regulation).</li>
<li>Multiple ways of assessing learners (essay, video, project) → <strong>Action and Expression</strong>.</li>
<li><strong>Personas</strong> with disabilities in the design phase support usability and UX work.</li>
<li><strong>Usability testing with people with disabilities</strong> is the gold standard for finding real barriers.</li>
<li>Speech-to-text began as assistive technology and is now used by everyone: a classic example of the “curb-cut effect”, where a feature made for disability helps all.</li>
</ul>
${src([['CPACC Jeopardy review', 'https://jeopardylabs.com/play/cpacc-final-review-3'], D100('https://100daysofa11y.com/2019/12/16/usability-accessibility/')])}`,

'intl-regional': `
<ul>
<li><strong>UDHR (1948):</strong> adopted in Paris on 10 December 1948; <strong>30 articles</strong>; drafted by a commission chaired by <strong>Eleanor Roosevelt</strong>.</li>
<li><strong>CRPD:</strong> <strong>50 articles</strong>. Covers communication, health, assistive technology, access to information, independent living, personal mobility and political life.</li>
<li><strong>Optional Protocol to the CRPD</strong> (adopted with it in 2006, in force 2008): lets the Committee receive <strong>complaints from individuals</strong> and investigate.</li>
<li>The <strong>US signed the CRPD in 2009 but has not ratified it</strong>.</li>
<li><strong>Marrakesh Treaty:</strong> adopted 2013 in Morocco; came into force in 2016. The US joined in 2019.</li>
</ul>

<h3>More regional instruments</h3>
${t([
 ['1988', 'Council of Europe', 'Additional Protocol to the European Social Charter: expands its rights'],
 ['1996', 'Council of Europe', 'Revised European Social Charter: updates and expands the 1961 Charter'],
 ['2004', 'League of Arab States', 'Arab Charter on Human Rights: names disability; Article 40 covers accessibility, education, health and community life'],
 ['2012', 'ASEAN', 'ASEAN Human Rights Declaration: names persons with disabilities among vulnerable groups'],
 ['2012', 'UN ESCAP (Asia-Pacific)', 'Incheon Strategy “Make the Right Real”: 10 goals to put the CRPD into practice; accessibility is one goal']
], ['Year', 'Body', 'Instrument'])}
${src([D100('https://100daysofa11y.com/2019/12/17/the-many-laws-of-accessibility-part-1-conventions-treaties/'), ['ChelseA11y: All legislation', 'https://chelsea11y.com/cpacc/legislation.html']])}`,

national: `
<p><strong>Three kinds of law</strong> help you sort any country’s rules:</p>
${t([
 ['Civil rights / anti-discrimination', 'Bans discrimination generally; enforced mostly by complaints', 'ADA, UK Equality Act, AODA'],
 ['Procurement', 'Government must buy accessible technology', 'Section 508, EU procurement directives'],
 ['Technology / web standards', 'Sets a technical standard, usually WCAG', 'France RGAA, Germany BITV, Japan JIS X 8341']
], ['Type', 'What it does', 'Examples'])}
<h3>More US laws</h3>
${t([
 ['1964', 'Civil Rights Act', 'Equal rights; disability not originally included'],
 ['1973', 'Rehabilitation Act, <strong>Section 504</strong>', 'No discrimination in programmes that receive <strong>federal funding</strong> (education, employment)'],
 ['1973 (amended 1998, refreshed 2018)', 'Rehabilitation Act, <strong>Section 508</strong>', 'Federal ICT; the 2018 refresh aligned it with WCAG 2.0 AA'],
 ['1996', 'Telecommunications Act, <strong>Section 255</strong>', 'Telecom equipment and services must be accessible'],
 ['1990', 'ADA', 'Title I employment, Title II state and local government, Title III public accommodations']
], ['Year', 'Law', 'Covers'])}
<h3>Ontario: two different laws</h3>
<ul>
<li><strong>ODA</strong>: Ontarians with Disabilities Act, <strong>2001</strong> (in the BoK).</li>
<li><strong>AODA</strong>: Accessibility for Ontarians with Disabilities Act, <strong>2005</strong>, with standards that include web accessibility.</li>
</ul>
<h3>Other countries</h3>
${t([
 ['UK', 'Equality Act 2010 replaced the <strong>Disability Discrimination Act 1995</strong>'],
 ['Japan', 'Act on the Elimination of Discrimination against Persons with Disabilities (2013); <strong>JIS X 8341</strong> web standard'],
 ['France', 'RGAA (based on WCAG), for government and public services; 2005 equal opportunity law'],
 ['Germany', 'BITV 2.0, for government'],
 ['Italy', 'Law 4/2004, the “Stanca Law”'],
 ['Spain', 'Law 34/2002 (information society) and Law 51/2003 (non-discrimination)'],
 ['Netherlands', 'Procurement Act 2012, WCAG AA'],
 ['Ireland', 'Disability Act 2005 and its Code of Practice'],
 ['Australia', 'Disability Discrimination Act 1992, covering government and private sector'],
 ['New Zealand', 'Human Rights Amendment Act 2001; government web standards'],
 ['India', '<strong>Rights of Persons with Disabilities Act 2016</strong>; government websites follow WCAG-based guidelines'],
 ['Korea', 'Act on the Prohibition of Discrimination Against Persons with Disabilities']
], ['Country', 'Laws to know'])}
<p>Most countries’ web standards are WCAG-based, often at Level AA. Learn <strong>who must comply</strong> (government only, or private sector too).</p>

<h3>Six kinds of accessibility legislation</h3>
${t([
 ['Reasonable accommodation', 'Individual, case-by-case adjustments', 'EU Employment Equality Directive'],
 ['Universal accessibility', 'Requirements apply to everyone in advance', 'Section 508'],
 ['Anti-discrimination', 'Bans unequal treatment', 'ADA, UK Equality Act'],
 ['Procurement', 'Buy only accessible goods and services', 'EU Procurement Directive, US FAR'],
 ['Domain-specific', 'One sector, such as air travel or TV', 'ACAA, AVMSD, CVAA'],
 ['Technical standards', 'How to measure accessibility (a standard, not a law)', 'EN 301 549, WCAG']
], ['Kind', 'Meaning', 'Example'])}
<h3>More national laws</h3>
${t([
 ['2000', 'Cyprus', 'Persons with Disabilities Act: similar in approach to the ADA'],
 ['2000', 'Sweden', '“From Patient to Citizen” national action plan, which led to later anti-discrimination and accessibility laws'],
 ['2005', 'Japan', 'Services and Supports for Persons with Disabilities Act: funds support services'],
 ['2007', 'Korea', 'Act on the Prohibition of Discrimination Against Persons with Disabilities and Remedy Against Infringement of Their Rights: based on reasonable accommodation'],
 ['2013', 'Japan', 'Act on the Elimination of Discrimination against Persons with Disabilities, passed to ratify the CRPD'],
 ['2018', 'UK', 'Public Sector Bodies Accessibility Regulations: public sector websites and apps, WCAG 2.1 AA'],
 ['2019', 'Canada', 'Accessible Canada Act: federal law covering federally regulated sectors']
], ['Year', 'Country', 'Law'])}
<p><strong>ODA vs AODA:</strong> the 2001 ODA covered the public sector and had <strong>little enforcement power</strong>. The 2005 AODA covers <strong>public and private sectors</strong> and has <strong>enforcement power</strong>. India’s RPwD Act 2016 replaced an earlier 1995 law, implements the CRPD and makes humiliating a person with a disability an offence.</p>
${src([D100('https://100daysofa11y.com/2019/12/18/the-many-laws-of-accessibility-part-2-laws-regulations/'), ['ChelseA11y: All legislation', 'https://chelsea11y.com/cpacc/legislation.html'], ['CPACC Exam Prep study guide', 'https://cpaccexam.com/blog/cpacc-study-guide-2026']])}`,

'ict-laws': `
<ul>
<li>The <strong>CVAA</strong> covers streaming video, video chat, VoIP and text messaging, plus captions on online video that was shown on TV.</li>
<li>Before the WAD, <strong>EN 301 549</strong> was first published (2014) for <strong>public procurement of ICT</strong> in Europe.</li>
<li><strong>Section 508</strong> also affects companies that sell to the US federal government, because agencies must buy accessible products.</li>
<li><strong>VPAT</strong> (Voluntary Product Accessibility Template): a vendor’s document reporting how a product meets standards; the completed report is an <strong>ACR</strong> (Accessibility Conformance Report). Always verify it.</li>
</ul>

<ul>
<li><strong>European Accessibility Act</strong> requirements apply from <strong>28 June 2025</strong>.</li>
<li><strong>Air Carrier Access Act</strong> (1986) is the law; the <strong>Air Carrier Access Amendments Act</strong> (2017) was a bill that <strong>never passed</strong>.</li>
<li>Most laws point to <strong>WCAG 2.x Level AA</strong> as the technical benchmark.</li>
<li>For every law, know four things: <strong>region</strong>, <strong>public or private sector</strong>, <strong>which standard</strong> it uses, and what makes it different.</li>
</ul>
${src([D100('https://100daysofa11y.com/2019/12/18/the-many-laws-of-accessibility-part-2-laws-regulations/')])}`,

organisation: `
<h3>Ten management areas</h3>
${t([
 ['Integration (governance)', 'Cross-department team; goals; standards; tools; organisation-wide policy. Plan → Create → Test with experts and people with disabilities'],
 ['Scope', 'Define “done” and what may go to production. Work types: innovation, new design, retrofitting, maintenance'],
 ['Time', 'Best case 1–5% of development time; worst case 2–3× normal time, when teams lack skills, process and tools'],
 ['Cost', 'Mostly comes from time; plus consultants and testing software'],
 ['Quality', 'Accessibility acceptance criteria and user stories from planning; bug tracking; manual testing with people with disabilities'],
 ['Human resources', 'Hire people with disabilities and certified experts; train all staff'],
 ['Communication', 'Accessibility is standard practice; an accessibility lead with budget for training'],
 ['Risk', 'Legal liability, PR and accountability; severity of barriers and whether key tasks can be done'],
 ['Procurement', 'Buy accessible; review the VPAT; contract clauses; check contractor expertise'],
 ['Stakeholders', 'Designers, developers, testers and users with disabilities throughout']
], ['Area', 'Key points'])}
<ul>
<li>The cheapest accessibility is built in from the start; retrofitting costs most.</li>
<li><strong>No tool alone can confirm accessibility</strong>: automated checks plus knowledgeable human evaluation.</li>
<li>Evaluate early and throughout; problems are cheaper to fix early.</li>
</ul>
${src([D100('https://100daysofa11y.com/2019/12/19/organizational-governance-management/'), ['W3C: Introduction to Web Accessibility', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/']])}`
};
