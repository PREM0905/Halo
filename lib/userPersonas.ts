// User profiles for personalized content
export const USER_PERSONAS = {
  aryan: {
    name: 'Aryan',
    interests: ['Football', 'Coding'],
    style: 'Analytical',
    description: 'Football tactics + Coding'
  },
  yash: {
    name: 'Yash',
    interests: ['Cricket', 'Formula 1'],
    style: 'High-energy',
    description: 'Cricket + F1 live action'
  },
  amisha: {
    name: 'Amisha',
    interests: ['Books', 'Outer Space', 'Food'],
    style: 'Curious',
    description: 'Books + Space + Food'
  },
  chaitanya: {
    name: 'Chaitanya',
    interests: ['Cricket', 'Football'],
    style: 'Discussion-focused',
    description: 'Sports debates + Community'
  }
} as const;

export type UserPersona = keyof typeof USER_PERSONAS;

export function isValidUserPersona(username: string): username is UserPersona {
  return username.toLowerCase() in USER_PERSONAS;
}

export function getUserPersona(username: string) {
  const normalized = username.toLowerCase() as UserPersona;
  return USER_PERSONAS[normalized] || null;
}
