/**
 * Numerology utility functions for horoscope calculations
 */

/**
 * Reduce a number to a single digit (numerological reduction)
 * Exception: Master numbers 11, 22, 33 are not reduced
 */
export function reduceToSingleDigit(num: number): number {
  while (num >= 10) {
    if (num === 11 || num === 22 || num === 33) return num; // Master numbers
    num = Math.floor(num / 10) + (num % 10);
  }
  return num;
}

/**
 * Calculate Life Path Number from birth date (MMDDYYYY)
 */
export function calculateLifePathNumber(birthDate: string): number {
  // Format: MM/DD/YYYY or MMDDYYYY
  const cleanDate = birthDate.replace(/\D/g, '');
  if (cleanDate.length !== 8) {
    throw new Error('Invalid date format. Use MMDDYYYY or MM/DD/YYYY');
  }

  const month = parseInt(cleanDate.substring(0, 2));
  const day = parseInt(cleanDate.substring(2, 4));
  const year = parseInt(cleanDate.substring(4, 8));

  const sum = month + day + year;
  return reduceToSingleDigit(sum);
}

/**
 * Calculate Expression/Destiny Number from full name
 */
export function calculateExpressionNumber(name: string): number {
  const letterValues: { [key: string]: number } = {
    a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
    j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
    s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
  };

  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  if (cleanName.length === 0) {
    throw new Error('Name must contain at least one letter');
  }

  let sum = 0;
  for (const char of cleanName) {
    sum += letterValues[char] || 0;
  }

  return reduceToSingleDigit(sum);
}

/**
 * Calculate Soul Urge Number (vowels only)
 */
export function calculateSoulUrgeNumber(name: string): number {
  const vowels = 'aeiou';
  const letterValues: { [key: string]: number } = {
    a: 1, e: 5, i: 9, o: 6, u: 3,
  };

  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  let sum = 0;

  for (const char of cleanName) {
    if (vowels.includes(char)) {
      sum += letterValues[char];
    }
  }

  if (sum === 0) {
    throw new Error('Name must contain at least one vowel');
  }

  return reduceToSingleDigit(sum);
}

/**
 * Get numerology number interpretation
 */
export function getNumberInterpretation(num: number): {
  name: string;
  traits: string[];
  career: string[];
  love: string;
  lucky_color: string;
  lucky_day: string;
} {
  const interpretations: {
    [key: number]: {
      name: string;
      traits: string[];
      career: string[];
      love: string;
      lucky_color: string;
      lucky_day: string;
    };
  } = {
    1: {
      name: 'The Leader',
      traits: ['Independent', 'Ambitious', 'Determined', 'Courageous', 'Innovative'],
      career: ['Entrepreneur', 'Executive', 'Manager', 'Athlete', 'Pioneer'],
      love: 'You are a passionate leader in love. You take charge and expect loyalty. Your confidence attracts partners.',
      lucky_color: 'Red',
      lucky_day: 'Sunday',
    },
    2: {
      name: 'The Diplomat',
      traits: ['Cooperative', 'Tactful', 'Intuitive', 'Sensitive', 'Peaceful'],
      career: ['Counselor', 'Diplomat', 'Mediator', 'Teacher', 'Artist'],
      love: 'You seek harmony and balance. You are nurturing and value emotional connection deeply.',
      lucky_color: 'Green',
      lucky_day: 'Monday',
    },
    3: {
      name: 'The Creator',
      traits: ['Creative', 'Expressive', 'Optimistic', 'Social', 'Playful'],
      career: ['Artist', 'Writer', 'Entertainer', 'Designer', 'Communicator'],
      love: 'You bring joy and creativity to relationships. You are flirtatious and love expressing affection.',
      lucky_color: 'Yellow',
      lucky_day: 'Wednesday',
    },
    4: {
      name: 'The Builder',
      traits: ['Practical', 'Disciplined', 'Reliable', 'Hardworking', 'Stable'],
      career: ['Engineer', 'Accountant', 'Contractor', 'Administrator', 'Scientist'],
      love: 'You are loyal and dependable. You build lasting relationships based on trust and commitment.',
      lucky_color: 'Blue',
      lucky_day: 'Thursday',
    },
    5: {
      name: 'The Adventurer',
      traits: ['Dynamic', 'Adaptable', 'Curious', 'Energetic', 'Freedom-loving'],
      career: ['Travel Agent', 'Salesman', 'Journalist', 'Explorer', 'Teacher'],
      love: 'You crave excitement and variety. You are passionate but need freedom and independence.',
      lucky_color: 'Orange',
      lucky_day: 'Friday',
    },
    6: {
      name: 'The Caregiver',
      traits: ['Responsible', 'Caring', 'Nurturing', 'Honest', 'Community-minded'],
      career: ['Doctor', 'Nurse', 'Counselor', 'Social Worker', 'Mediator'],
      love: 'You are a devoted partner who prioritizes family. You show unconditional love and support.',
      lucky_color: 'Indigo',
      lucky_day: 'Tuesday',
    },
    7: {
      name: 'The Seeker',
      traits: ['Analytical', 'Spiritual', 'Philosophical', 'Mysterious', 'Intuitive'],
      career: ['Philosopher', 'Researcher', 'Scientist', 'Psychologist', 'Mystic'],
      love: 'You seek deep intellectual and spiritual connection. You value truth and understanding in relationships.',
      lucky_color: 'Purple',
      lucky_day: 'Saturday',
    },
    8: {
      name: 'The Leader of Leaders',
      traits: ['Ambitious', 'Powerful', 'Responsible', 'Authoritative', 'Practical'],
      career: ['CEO', 'Banker', 'Judge', 'Entrepreneur', 'Politician'],
      love: 'You are magnetic and commanding. You seek an equal partner who respects your ambitions.',
      lucky_color: 'Silver',
      lucky_day: 'Thursday',
    },
    9: {
      name: 'The Humanitarian',
      traits: ['Compassionate', 'Idealistic', 'Generous', 'Wise', 'Selfless'],
      career: ['Activist', 'Teacher', 'Counselor', 'Artist', 'Charity Worker'],
      love: 'You love unconditionally with a universal perspective. You seek to uplift your partner.',
      lucky_color: 'Gold',
      lucky_day: 'Monday',
    },
    11: {
      name: 'The Inspirational',
      traits: ['Intuitive', 'Visionary', 'Spiritual', 'Idealistic', 'Sensitive'],
      career: ['Spiritual Teacher', 'Artist', 'Healer', 'Counselor', 'Writer'],
      love: 'You are a spiritual lover seeking transcendent connection. You inspire your partners.',
      lucky_color: 'Silver',
      lucky_day: 'Friday',
    },
    22: {
      name: 'The Master Builder',
      traits: ['Practical Visionary', 'Ambitious', 'Responsible', 'Disciplined', 'Determined'],
      career: ['Architect', 'Engineer', 'Strategist', 'CEO', 'Organizer'],
      love: 'You build empires and relationships with vision and discipline. You are a devoted partner.',
      lucky_color: 'Gold',
      lucky_day: 'Monday',
    },
  };

  return interpretations[num] || interpretations[1];
}

/**
 * Get horoscope reading for today
 */
export function getHoroscopeReading(lifePathNumber: number, expressionNumber: number): string {
  const lifePathInterpretation = getNumberInterpretation(lifePathNumber);
  const expressionInterpretation = getNumberInterpretation(expressionNumber);

  const readings = [
    `Today brings new opportunities for ${lifePathInterpretation.name.toLowerCase()}. Your natural ${lifePathInterpretation.traits[0].toLowerCase()} nature will guide you.`,
    `As a ${expressionInterpretation.name.toLowerCase()}, you may find creative energy flowing through you today. Express yourself boldly.`,
    `The universe aligns with your ${lifePathInterpretation.traits[1].toLowerCase()} nature. Trust your instincts.`,
    `A day to build on your strengths. Your ${expressionInterpretation.traits[2].toLowerCase()} energy attracts positive influences.`,
    `Remember your purpose: you are a ${lifePathInterpretation.name.toLowerCase()}. Today calls you to embody these qualities.`,
  ];

  return readings[Math.floor(Math.random() * readings.length)];
}

/**
 * Generate full numerology report
 */
export function generateNumerologyReport(name: string, birthDate: string) {
  const lifePathNumber = calculateLifePathNumber(birthDate);
  const expressionNumber = calculateExpressionNumber(name);
  const soulUrgeNumber = calculateSoulUrgeNumber(name);

  const lifePathInfo = getNumberInterpretation(lifePathNumber);
  const expressionInfo = getNumberInterpretation(expressionNumber);
  const soulUrgeInfo = getNumberInterpretation(soulUrgeNumber);

  return {
    name,
    birthDate,
    lifePathNumber,
    expressionNumber,
    soulUrgeNumber,
    lifePathInfo,
    expressionInfo,
    soulUrgeInfo,
    todayReading: getHoroscopeReading(lifePathNumber, expressionNumber),
  };
}
