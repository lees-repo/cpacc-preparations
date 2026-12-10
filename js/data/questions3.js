// Third set of original questions, on material added from ChelseA11y, CPACC Exam Prep
// and other learner resources. The FIRST option is the correct one.
const Q = (t, q, o, e) => ({ t, q, o, e });

export const QUESTIONS3 = [
Q('models', 'Which model of disability is the foundation of the CRPD?', ['Human rights model', 'Charity model', 'Medical model', 'Economic model'], 'The CRPD treats people with disabilities as rights holders, the human rights model that grew out of social model thinking.'),
Q('models', 'In social model thinking, what is the difference between impairment and disability?', ['Impairment is a difference in body or mind; disability results from barriers in society', 'They mean exactly the same thing', 'Impairment is temporary; disability is permanent', 'Disability is medical; impairment is social'], 'The social model separates the impairment from the disabling barriers.'),
Q('models', 'Segregated, specialised services (such as separate institutions) are most associated with which model?', ['Medical model', 'Social model', 'Social identity model', 'Human rights model'], 'The medical model leads to specialised, separate solutions; the social model to integrated, mainstream ones.'),

Q('senses', 'Glaucoma usually affects vision by:', ['Damaging the optic nerve and reducing peripheral vision first', 'Clouding the lens', 'Removing central vision first', 'Causing colour blindness'], 'Glaucoma damages the optic nerve; side vision is often lost first.'),
Q('senses', 'Which condition clouds the lens of the eye and is a leading cause of vision impairment worldwide?', ['Cataracts', 'Macular degeneration', 'Hemianopia', 'Retinitis pigmentosa'], 'Cataracts cause hazy, faded vision and are treatable with surgery.'),
Q('senses', 'In the US, a person is legally blind with a visual field of how many degrees or less?', ['20 degrees', '50 degrees', '90 degrees', '5 degrees'], 'Or visual acuity of 20/200 or worse in the better eye with correction.'),

Q('speech-mobility', 'Eye-tracking systems are often used by people with which condition, which progressively removes muscle control?', ['ALS (motor neurone disease)', 'Dyslexia', 'Central auditory processing disorder', 'Glaucoma'], 'As movement and speech are lost, eye gaze can still control a computer.'),
Q('speech-mobility', 'Paralysis of all four limbs after a spinal cord injury is called:', ['Quadriplegia (tetraplegia)', 'Paraplegia', 'Hemianopia', 'Ataxia'], 'Paraplegia affects the legs; quadriplegia affects all four limbs.'),
Q('speech-mobility', 'Which speech and language tool helps a person with aphasia communicate?', ['An AAC device with symbols and text-to-speech', 'A screen magnifier', 'A braille display', 'A hearing aid'], 'AAC supports people who struggle to produce or understand language.'),

Q('cognitive', 'About what share of people with epilepsy have photosensitive epilepsy?', ['3%', '50%', '90%', 'All of them'], 'Not all epilepsy is photosensitive; about 3% of people with epilepsy are affected by flashing light.'),
Q('cognitive', 'About what proportion of people with ADHD have the inattentive type only?', ['2 to 3 in 10', '9 in 10', '1 in 100', 'Half'], 'The BoK notes 2–3 in 10 people with ADHD have attention problems only.'),
Q('cognitive', 'Which condition is a genetic cause of intellectual disability?', ['Down syndrome', 'Dyscalculia', 'Glaucoma', 'Aphasia'], 'Down syndrome usually includes intellectual disability.'),

Q('stats-etiquette', 'About how many people in the EU use sign language as their first language?', ['750,000', '7.5 million', '75,000', '75 million'], 'The BoK cites about 750,000 people.'),
Q('stats-etiquette', 'About what share of people with vision impairment live in low-income settings?', ['90%', '10%', '50%', '25%'], 'Most vision impairment is in low-income settings and could often be prevented.'),
Q('stats-etiquette', 'Which expression should you avoid when writing about disability?', ['“Wheelchair-bound”', '“Person who uses a wheelchair”', '“Disabled person”', '“Person with a disability”'], '“Wheelchair-bound” suggests confinement; the chair gives mobility.'),

Q('ud-accommodation', 'Addressing accessibility early in design and development is sometimes called:', ['Shifting left', 'Retrofitting', 'Remediation', 'Sunsetting'], 'Moving accessibility earlier in the process (to the left on a timeline) is cheaper than fixing it later.'),
Q('ud-accommodation', 'Kerb cuts that help wheelchair users also help people with prams, bikes and suitcases. This is known as:', ['The curb-cut effect', 'The social model', 'Retrofitting', 'Equitable use'], 'A feature designed for disability that benefits everyone.'),
Q('ud-accommodation', 'Which statement about universal design and accessibility is correct?', ['They overlap but are not identical', 'They are exactly the same thing', 'Universal design ignores disability', 'Accessibility applies only to buildings'], 'Accessibility focuses on people with disabilities; universal design aims to include everyone.'),

Q('wcag-built', 'In which year was WCAG 2.2 published?', ['2023', '2008', '2018', '2016'], 'WCAG 2.2 was published in October 2023 and added nine success criteria.'),
Q('wcag-built', 'Which WCAG conformance level do most laws and policies require?', ['Level AA', 'Level A', 'Level AAA', 'No level'], 'AA is the common legal benchmark.'),
Q('wcag-built', 'What does the CPACC exam test about WCAG?', ['Its structure: principles, guidelines and conformance levels', 'How to code each success criterion', 'How to run automated tools', 'How to write ARIA'], 'Detailed testing and implementation are for the WAS exam.'),

Q('ud-principles', 'Audible and visual signals at a pedestrian crossing best show which principle?', ['Perceptible information', 'Flexibility in use', 'Low physical effort', 'Equitable use'], 'Information is given through more than one sense.'),
Q('ud-principles', 'A website lets users navigate by mouse, keyboard, touch or voice. Which principle is this?', ['Flexibility in use', 'Equitable use', 'Tolerance for error', 'Perceptible information'], 'Offering choice in methods of use.'),
Q('ud-principles', 'A wide, step-free toilet with space to turn a wheelchair best shows which principle?', ['Size and space for approach and use', 'Low physical effort', 'Simple and intuitive use', 'Tolerance for error'], 'Space for approach, reach and assistive devices.'),

Q('udl-ux', 'A course offers captions, transcripts and slides for each lecture. Which UDL principle does this support?', ['Representation', 'Engagement', 'Action and Expression', 'Executive function'], 'Different ways of perceiving the same content.'),
Q('udl-ux', 'The “persona spectrum” helps designers remember that limitations can be:', ['Permanent, temporary or situational', 'Only permanent', 'Only medical', 'Only cognitive'], 'For example: one arm (permanent), a broken arm (temporary), holding a baby (situational).'),
Q('udl-ux', 'Which UDL principle relates to the “why” of learning?', ['Engagement', 'Representation', 'Action and Expression', 'Perception'], 'Why = Engagement, What = Representation, How = Action and Expression.'),

Q('intl-regional', 'Which regional human rights charter names disability and covers accessibility in its Article 40?', ['Arab Charter on Human Rights', 'European Convention on Human Rights', 'African Charter on Human and Peoples’ Rights', 'ASEAN Charter'], 'The 2004 Arab Charter, from the League of Arab States.'),
Q('intl-regional', 'The Incheon Strategy is a plan to implement the CRPD in which region?', ['Asia and the Pacific', 'Europe', 'Africa', 'The Americas'], 'Adopted through UN ESCAP in 2012, with 10 goals including accessibility.'),
Q('intl-regional', 'Which body adopted the 2018 African Disability Rights Protocol?', ['African Union', 'European Union', 'Organization of American States', 'League of Arab States'], 'It adapts the CRPD to the African context.'),

Q('national', 'How does AODA (2005) differ from the earlier ODA (2001)?', ['AODA covers the private sector too and has enforcement power', 'AODA covers only government', 'AODA was repealed in 2001', 'They are the same law'], 'The ODA had little enforcement power and focused on the public sector.'),
Q('national', 'Which UK regulations require public sector websites and apps to meet WCAG 2.1 AA?', ['Public Sector Bodies Accessibility Regulations 2018', 'Equality Act 2010', 'Disability Discrimination Act 1995', 'Human Rights Act 1998'], 'They implement the EU Web Accessibility Directive in the UK.'),
Q('national', 'Which kind of legislation sets out requirements in advance that apply to everyone, rather than case by case?', ['Universal accessibility', 'Reasonable accommodation', 'Domain-specific', 'Charity law'], 'Universal accessibility laws, like Section 508, apply up front.'),

Q('ict-laws', 'What is the status of the US Air Carrier Access Amendments Act of 2017?', ['A bill that was introduced but never passed', 'An enacted law replacing the ADA', 'An EU directive', 'A W3C standard'], 'The 1986 Air Carrier Access Act is the law; the 2017 Amendments Act was a proposal.'),
Q('ict-laws', 'From what date must products and services covered by the European Accessibility Act comply?', ['28 June 2025', '1 January 2019', '23 September 2020', '1 January 2030'], 'The EAA was adopted in 2019 and applies from 28 June 2025.'),
Q('ict-laws', 'Which of these is a technical standard, not a law?', ['EN 301 549', 'European Accessibility Act', 'Web Accessibility Directive', 'Equality Act 2010'], 'Laws reference EN 301 549, but it is itself a standard.'),

Q('organisation', 'Which document shows how a vendor’s product conforms to accessibility standards?', ['Accessibility Conformance Report (ACR)', 'Accessibility statement', 'Privacy policy', 'Style guide'], 'An ACR is often created using the VPAT template.'),
Q('organisation', 'What should an organisation do before relying on a vendor’s accessibility claims?', ['Verify them through testing or expert review', 'Accept them as written', 'Ask the vendor’s marketing team', 'Ignore them'], 'Best practice is to verify claims and put requirements in the contract.'),
Q('organisation', 'Which European guidance uses the model Policy, Plan, Practice?', ['European Agency for Special Needs and Inclusive Education guidelines for accessible information', 'W3C WAI planning guide', 'Capability Maturity Model', 'Business Disability Forum model'], 'W3C uses Initiate, Plan, Implement, Sustain.')
];
