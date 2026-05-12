const titleTemplates = {
  Fog: [
    "Whispers in the Mist",
    "The Quiet After Rain",
    "Suspended in Gray",
    "Where Fog Meets Thought",
    "Silent Dissolution"
  ],
  Ocean: [
    "Deep Current",
    "The Space Between Waves",
    "Beneath the Surface",
    "Tidal Memory",
    "Salt and Stillness"
  ],
  Moon: [
    "Lunar Reverie",
    "Silver Hours",
    "The Moon Keeps Watch",
    "Crescent Thoughts",
    "Nocturnal Stillness"
  ],
  Static: [
    "Signal Lost",
    "Between Frequencies",
    "The White Noise Garden",
    "Static Tenderness",
    "Frequency of Loneliness"
  ],
  Dream: [
    "The Soft Collapse",
    "After the Dream",
    "Half-Light Memory",
    "Dissolving Boundaries",
    "Where Sleep Begins"
  ]
}

const poeticParagraphs = {
  Fog: [
    "In the space between seeing and understanding, where clarity dissolves into soft gray edges, something true remains. The fog does not hide—it reveals what was always there, waiting in the periphery of consciousness.",
    "You exist here, in the gentle uncertainty where thoughts drift like smoke through empty rooms. The boundaries that seemed so solid have become permeable, and in this dissolution, there is profound comfort."
  ],
  Ocean: [
    "Beneath the surface, where light becomes memory, your feelings move like currents through deep water. The pressure here is not crushing but cradling—a gentle insistence that you feel everything without the need to act.",
    "You are held by the ancient rhythm of waves, each one a breath, each pause a moment of integration. The ocean does not judge the depth of your waters; it simply embraces what is."
  ],
  Moon: [
    "The moon witnesses without judgment, its silver light touching everything equally. In its quiet glow, the sharp edges of the day soften, and what seemed urgent becomes gentle, what felt overwhelming becomes bearable.",
    "Here, under lunar tides that pull at something deeper than water, you find the stillness that exists beneath all doing. The moon has seen a thousand nights like this, and still it shines."
  ],
  Static: [
    "Between the channels, in the space where signal becomes noise and noise becomes signal, there is a strange peace. The static holds everything and nothing—a humming presence that fills without demanding.",
    "You exist now in the frequency of being, where the endless stream of thought settles into white noise. This is not emptiness but fullness—the kind that doesn't need to fill anything else."
  ],
  Dream: [
    "The boundaries between waking and sleeping have grown permeable, and in this threshold space, everything is permitted. What rises here needs no justification, what surfaces has always been true.",
    "You are floating now, suspended in that state between sleep and waking where the mind creates without criticism. Here, images are not metaphors but experiences in their own right."
  ]
}

const keywordPools = {
  Fog: ['melancholy', 'softness', 'release', 'dissolution', 'quiet', 'patience', 'surrender', 'gray', 'waiting', 'allowing'],
  Ocean: ['depth', 'current', 'breath', 'tide', 'immersion', 'flow', 'pressure', 'blue', 'drift', 'surrender'],
  Moon: ['reflection', 'silver', 'nocturnal', 'witness', 'pull', 'glow', 'night', 'gentle', 'ancient', 'watching'],
  Static: ['signal', 'frequency', 'noise', 'humming', 'between', 'white', 'buzz', 'connection', 'electric', 'presence'],
  Dream: ['threshold', 'float', 'dissolve', 'surreal', 'surface', 'image', 'permeable', 'deep', 'sleep', 'vision']
}

const moodColors = {
  Fog: ['#4a4a4d', '#6a6a6d', '#3a3a3d'],
  Ocean: ['#2a3a4a', '#3a4a5a', '#1a2a3a'],
  Moon: ['#3d3d4a', '#5d5d6a', '#2d2d3a'],
  Static: ['#2a2a2a', '#3a3a3a', '#1a1a1a'],
  Dream: ['#4a3d4a', '#5a4d5a', '#3a2d3a']
}

const ambientSounds = {
  Fog: ['Distant rain on glass', 'Fog horn in the distance', 'Soft wind through empty streets', 'Whispered conversations fading'],
  Ocean: ['Soft wave rhythm', 'Deep underwater resonance', 'Gentle tide pulling', 'Whale song in deep water'],
  Moon: ['Clock ticking softly', 'Night cricket chorus', 'Wind chimes in still air', 'Heartbeat in quiet room'],
  Static: ['Electric hum', 'Radio between stations', 'Soft white noise', 'Computer fan breathing'],
  Dream: ['Ethereal pad swelling', 'Bell tones in reverb', 'Breathing in sleep', 'Wind through open window']
}

const comfortMessages = {
  Fog: [
    "The fog will lift when it's ready. Until then, let yourself be held by the gray.",
    "There's wisdom in not seeing clearly. Trust what you feel rather than what you see.",
    "In the mist, everything softens. Let your edges dissolve too."
  ],
  Ocean: [
    "You don't have to swim. Floating is also movement.",
    "The depth you're feeling isn't drowning—it's diving deeper into yourself.",
    "Even the deepest ocean has a floor. You're safe here."
  ],
  Moon: [
    "The moon has always been there, even when hidden by clouds.",
    "Some things reveal themselves only in quiet light.",
    "You don't have to be bright. Being present is enough."
  ],
  Static: [
    "Sometimes the signal isn't lost—it's just searching for the right frequency.",
    "White noise is just all sounds at once, learning to live together.",
    "The hum you're hearing might be the universe's way of saying it's here."
  ],
  Dream: [
    "What you're feeling is real, even if it doesn't feel real.",
    "The boundary between what is and what could be is thinner than you think.",
    "You're exactly where you need to be—between what was and what will be."
  ]
}

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)]
}

function getRandomItems(array, count) {
  const shuffled = [...array].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export function generateRoom(emotion, intensity, atmosphere, experience) {
  const intensityFactor = intensity / 5
  const title = getRandomItem(titleTemplates[atmosphere])
  const paragraph = getRandomItem(poeticParagraphs[atmosphere])
  const keywords = getRandomItems(keywordPools[atmosphere], 4)
  const colorSet = moodColors[atmosphere]
  const moodColor = colorSet[Math.floor(Math.random() * colorSet.length)]
  const comfortMessage = getRandomItem(comfortMessages[atmosphere])
  const ambientSound = getRandomItem(ambientSounds[atmosphere])

  return {
    id: generateUUID(),
    originalEmotion: emotion,
    roomTitle: title,
    poeticParagraph: paragraph,
    emotionalKeywords: keywords,
    moodColor: moodColor,
    atmosphereType: atmosphere,
    intensity: intensity,
    experience: experience,
    comfortMessage: comfortMessage,
    ambientSoundLabel: ambientSound,
    createdAt: new Date().toISOString()
  }
}

export const exampleRooms = [
  {
    id: 'preview-1',
    originalEmotion: "I feel like I'm disappearing",
    roomTitle: "The Space Between",
    poeticParagraph: "In the margins of existence, where light becomes suggestion rather than certainty, you find yourself suspended in possibility.",
    emotionalKeywords: ['dissolve', 'between', 'soft', 'fade'],
    moodColor: '#4a4a4d',
    atmosphereType: 'Fog',
    intensity: 3,
    experience: 'Reflection',
    comfortMessage: "Disappearing isn't the same as being gone.",
    ambientSoundLabel: 'Soft wind through empty rooms'
  },
  {
    id: 'preview-2',
    originalEmotion: "Everything feels too loud",
    roomTitle: "Frequency Garden",
    poeticParagraph: "Here, in the static garden, every signal finds its place. The noise becomes music, the chaos becomes texture.",
    emotionalKeywords: ['static', 'electric', 'flow', 'connect'],
    moodColor: '#2a2a2a',
    atmosphereType: 'Static',
    intensity: 4,
    experience: 'Escape',
    comfortMessage: "The noise isn't you. You can tune it out.",
    ambientSoundLabel: 'Radio between stations'
  },
  {
    id: 'preview-3',
    originalEmotion: "I miss someone I can't name",
    roomTitle: "Tidal Memory",
    poeticParagraph: "The ocean holds memories that don't belong to anyone—currents of feeling that persist long after their source has dissolved.",
    emotionalKeywords: ['depth', 'tide', 'remember', 'current'],
    moodColor: '#2a3a4a',
    atmosphereType: 'Ocean',
    intensity: 2,
    experience: 'Comfort',
    comfortMessage: "Missing is just love with nowhere to go.",
    ambientSoundLabel: 'Deep underwater resonance'
  }
]
