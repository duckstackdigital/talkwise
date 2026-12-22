// Text from https://talkwise.info/ (captured 2026-12-21), with obvious typos fixed.
import sienet from '@/assets/team-sienet-heyns.webp'
import tsakane from '@/assets/team-tsakane-matieke.webp'
import ulrike from '@/assets/team-ulrike-petrick.webp'
import nompumelelo from '@/assets/team-nompumelelo-maake.webp'

export const site = {
  name: 'TalkWise',
  practice: 'Sienet Heyns Speech and Language therapists',
  established: 1999,
  tagline: 'Developing communication and learning for life!',
  motto: 'Making a difference one small step at a time!',
  // Digits only, with country code and no "+", e.g. 27821234567.
  whatsappNumber: '27793170432',
  whatsappMessage: "Hi TalkWise, I'd like to find out more about therapy for my child.",
}

export const about =
  "The practice of Sienet Heyns Speech and Language therapists has been established in 1999 and we have been blessed to have grown since then into a team of passionate speech therapists each bringing their own expertise and passion to ensure that our clients receive the best service. We believe in parent-centered therapy to help parents become empowered facilitators of their child's development. We work within a multi-disciplinary team to ensure every aspect of development is addressed. Our motto is \"Making a difference one small step at a time\" We know how important effective communication is in order to reach your full potential. Each client is important to us!"

export const serviceCategories = [
  {
    id: 'speech',
    label: 'Speech',
    services: [
      {
        title: 'Articulation/Speech sound production',
        description: 'Problems in this area can cause unintelligible speech and inability to convey a message clearly.',
      },
      {
        title: 'Stuttering',
        description: 'Refers to any disfluencies in speech affecting effective communication.',
      },
      {
        title: 'Voice problems',
        description: 'Refers to any problems of the vocal cords caused by voice misuse or pathology leading to hoarse voice quality, inappropriate volume and intonation.',
      },
    ],
  },
  {
    id: 'language',
    label: 'Language',
    services: [
      {
        title: 'Receptive Language',
        description: 'Ability to understand and comprehend spoken and written language.',
      },
      {
        title: 'Expressive Language',
        description: 'Ability to express oneself with words, gestures or devices to convey a message.',
      },
      {
        title: 'Academic language',
        description: 'Putting thoughts in written form with correct sentence construction and grammar. The foundation of scholastic ability and success.',
      },
      {
        title: 'Pragmatics',
        description: 'This refers to the social aspect of communication and includes eye contact, turn-taking, topic maintenance and use of various communication functions such as requesting, denying, explaining and reasoning.',
      },
    ],
  },
  {
    id: 'literacy',
    label: 'Listening & literacy',
    services: [
      {
        title: 'Auditory Processing',
        description: 'The ability to understand and process sounds and speech where hearing and intelligence is normal. Listening is not the same as hearing! Delays can have a serious impact on functioning in the classroom with regards to following of instructions, reading and spelling.',
      },
      {
        title: 'Reading abilities',
        description: 'Speed of reading, comprehension and fluency.',
      },
      {
        title: 'Spelling abilities',
        description: 'Ability to write down words with an understanding of spelling rules, phonemic awareness and phonics.',
      },
    ],
  },
  {
    id: 'early',
    label: 'Early years & feeding',
    services: [
      {
        title: 'Early Communication Development',
        description: 'Treatment for children from 0-3 years with regards to their communication development. Research has shown that the earlier you start with therapy the higher the success rate. It focuses on parent training and involvement in the therapy process.',
      },
      {
        title: 'Swallowing and feeding disorders',
        description: 'Refers to eating difficulties due to texture sensitivity, drooling, poor oral-motor muscles and incorrect tongue placement.',
      },
    ],
  },
]

export const team = [
  {
    name: 'Sienet Heyns',
    role: 'Owner, speech-language therapist and audiologist',
    focus: ['Practice owner', 'Speech & language', 'Audiology'],
    photo: sienet,
    backdrop: 'teal' as const,
    bio: 'I am Sienet Heyns, Speech-language therapist and Audiologist and owner of the speech therapy practice. I finished my B. Communication Pathology degree Cum Laude at University of Pretoria in 1995. I have 30 years of experience in private practice. I am married to a wonderful husband and have 3 children aged 26, 25 and 21 years. I am a child of God and strive to make a difference in everything I do. I am passionate about my work, and really enjoy being a speech therapist (except for typing reports after hours!!)',
  },
  {
    name: 'Tsakane Matieke',
    role: 'Speech therapist and audiologist',
    focus: ['Literacy', 'Stuttering', 'Paediatric dysphagia'],
    photo: tsakane,
    backdrop: 'blush' as const,
    bio: 'Tsakane Matieke is a speech therapist and audiologist who qualified at the University of the Witwatersrand in 2019. She is also doing her Masters in Audiology at Wits. She has 6 years of experience and loves literacy, stuttering, and paediatric dysphagia. She can assist in therapy in the following languages: English, Setswana, Sesotho, SASL, Xitsonga and Sepedi. Her motto in life is: Do the best you can, and leave the rest to God!',
  },
  {
    name: 'Ulrike Petrick',
    role: 'Speech therapist and audiologist',
    focus: ['Neurodevelopmental', 'Autism', 'Adult neuro'],
    photo: ulrike,
    backdrop: 'pink' as const,
    bio: 'Ulrike Petrick is a speech therapist and audiologist from University of the Witwatersrand. She graduated in 2018 and completed her community service at Mafikeng Hospital. She has a specific interest in neurodevelopmental cases, especially Autism and adult neuro. She has completed two additional diplomas in Autism Awareness and has done numerous courses to ensure up-to-date service provision and holistic treatment. We are privileged to have her as part of the team. Her motto in life: Whatever you do make sure you do it with absolute intent and always focus on being productive instead of busy.',
  },
  {
    name: 'Nompumelelo Maake',
    role: 'Speech therapist and audiologist',
    photo: nompumelelo,
    backdrop: 'mint' as const,
  },
]

export const testimonials = [
  {
    author: "Atlegang's Mommy, Tumi",
    stars: 5,
    quote: "The first day we met Sienet we were greeted by her kind eyes & warm smile. That immediately put all of us at ease. She has a wonderful way of allowing and leading my daughter to just be herself, yet make so much progress in her own way. I respect her technique as I see all the amazing changes in my child & home. I look forward to seeing the process through. We're in good hands.",
  },
  {
    author: 'Theo Van Der Walt',
    stars: 5,
    quote: "Passion, compassion, dedication and a steadfast confidence are words that come to mind when I think of Sienet Heyns. My wife and I had the privilege to meet Sienet in 2008 at her practice in Pretoria North where we really saw the embodiment of the afore-mentioned words through our son's therapy journey. In this journey we connected with Sienet and found a person with such a caring heart and a kind and faithful spirit that comforted us in the trying times coming to grips with our son's disability. I remember the day we sat in Sienet's office when she conveyed the fact that her evaluation of our son indicated that he is most probably on the Autism Spectrum. This moment is etched in my mind but not for the less than desirable outcome of an evaluation but for the pure compassion that we found in Sienet's words and actions but even more in the comfort in the words of hope and faith that followed over the therapy period. Our son's therapy with Sienet as Speech Therapist and a Occupational Therapist from the same practice was the highlight of my son's week and we saw him being transformed from a very troubled boy into a young person who found joy and confidence. It is clear as day that Sienet played an immense role in this transformation and it is a privilege to know that this dedication, passion, compassion and steadfast faith is still the essence of who Sienet is. I am assured that we were not the only family who have had this life changing encounter with Sienet and I believe there will be many to come.",
  },
]

// Both offices keep the same hours.
export const hours = { label: 'Monday to Friday, 09:00 – 17:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' }

export const offices = [
  { id: 'pretoria-north', name: 'Pretoria North', street: '437 Brits Rd', suburb: 'Pretoria North', city: 'Pretoria', postalCode: '0116' },
  { id: 'wonderboom', name: 'Wonderboom', street: '183 Marija Street', suburb: 'Wonderboom', city: 'Pretoria', postalCode: '0182' },
]

export const mapsUrl = (office: (typeof offices)[number]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.street}, ${office.suburb}, ${office.city}, ${office.postalCode}`)}`
