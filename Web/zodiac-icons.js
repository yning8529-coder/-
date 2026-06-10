/**
* Zodiac Icons Glyphs Repository
* Defines beautiful vector glyphs (viewBox="0 0 100 100") for the 12 zodiac signs
* which can be easily customized with CSS colors, gradients, and filters.
*/

const ZodiacIcons = {
  // Aries (牡羊座) - Ram's horns
  aries: `<path d="M50,85 L50,45 C50,32 38,20 25,20 C12,20 15,35 22,38 C29,41 36,32 38,26 M50,45 C50,32 62,20 75,20 C88,20 85,35 78,38 C71,41 64,32 62,26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Taurus (金牛座) - Bull's head and horns
  taurus: `<circle cx="50" cy="60" r="22" fill="none" stroke="currentColor" stroke-width="6"/>
           <path d="M22,30 C30,45 70,45 78,30" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,
  
  // Gemini (雙子座) - Twins (Roman numeral II)
  gemini: `<path d="M30,18 L70,18 M30,82 L70,82 M40,18 L40,82 M60,18 L60,82 M35,26 C42,26 42,74 35,74 M65,26 C58,26 58,74 65,74" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Cancer (巨蟹座) - Crab claws (whorls)
  cancer: `<circle cx="38" cy="38" r="14" fill="none" stroke="currentColor" stroke-width="6"/>
           <path d="M38,24 C55,24 75,32 75,50 C75,54 70,58 64,58" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
           <circle cx="62" cy="62" r="14" fill="none" stroke="currentColor" stroke-width="6"/>
           <path d="M62,76 C45,76 25,68 25,50 C25,46 30,42 36,42" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,
  
  // Leo (獅子座) - Lion's mane and tail
  leo: `<circle cx="32" cy="62" r="10" fill="none" stroke="currentColor" stroke-width="6"/>
        <path d="M38,54 C40,30 65,20 72,40 C76,50 62,68 70,80 C74,86 82,82 85,76" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Virgo (處女座) - Virgin (M with loop)
  virgo: `<path d="M25,25 L25,70 M25,35 C25,20 40,20 40,35 L40,70 M40,35 C40,20 55,20 55,35 L55,70 M55,35 C55,20 70,20 70,35 C70,55 60,65 60,75 M60,62 L74,78" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Libra (天秤座) - Scales
  libra: `<path d="M20,78 L80,78 M20,68 C35,68 35,42 50,42 C65,42 65,68 80,68" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M35,26 L65,26 M50,26 L50,42" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`,
  
  // Scorpio (天蠍座) - Scorpion (M with arrow)
  scorpio: `<path d="M25,25 L25,70 M25,35 C25,20 40,20 40,35 L40,70 M40,35 C40,20 55,20 55,35 L55,60 C55,72 65,72 70,72 L76,72 M70,64 L78,72 L70,80" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Sagittarius (射手座) - Archer (Arrow)
  sagittarius: `<path d="M20,80 L76,24 M54,24 L76,24 L76,46 M36,64 L54,82 M26,56 L44,38" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Capricorn (摩羯座) - Sea-goat
  capricorn: `<path d="M25,25 L25,75 M25,35 C25,20 42,20 42,35 L42,60 C42,75 56,75 60,65 C64,55 76,55 76,68 C76,80 62,82 56,72" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Aquarius (水瓶座) - Water bearer (Waves)
  aquarius: `<path d="M20,38 L32,26 L44,38 L56,26 L68,38 L80,26 M20,62 L32,50 L44,62 L56,50 L68,62 L80,50" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  
  // Pisces (雙魚座) - Two fish tied
  pisces: `<path d="M25,20 C45,35 45,65 25,80 M75,20 C55,35 55,65 75,80 M20,50 L80,50" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
};

/**
 * Generates the full HTML markup for a given zodiac icon
 * @param {string} name - The zodiac name (lowercase, e.g., 'aries')
 * @param {string} className - Optional CSS class to add
 * @returns {string} SVG HTML string
 */
function getZodiacSvg(name, className = '') {
  const glyph = ZodiacIcons[name.toLowerCase()] || '';
  return `
    <svg viewBox="0 0 100 100" class="zodiac-svg ${className}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow-${name}" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g filter="url(#glow-${name})">
        ${glyph}
      </g>
    </svg>
  `;
}
