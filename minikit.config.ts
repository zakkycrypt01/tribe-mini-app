const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: ""
  },
  miniapp: {
    version: "1",
    name: "Tribe", 
    subtitle: "LP Yield Copy Trading on Base", 
    description: "An LP yield copy-trading platform built on the Base blockchain that enables followers to seamlessly mirror the liquidity provision strategies of proven, high-performing 'Leaders,' thereby democratizing access to professional LP management and maximizing yield potential",
    screenshotUrls: [`${ROOT_URL}/TRIBE.jpg`],
    iconUrl: `${ROOT_URL}/TRIBE.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "defi",
    tags: ["defi", "crypto", "liquidity", "copytrading","LP Yield"],
    heroImageUrl: `${ROOT_URL}/TRIBE.jpg`, 
    tagline: "",
    ogTitle: "",
    ogDescription: "",
    ogImageUrl: `${ROOT_URL}/TRIBE.jpg`,
  },
} as const;

