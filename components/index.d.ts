/** Ate, Kuya, Alam Niyo Ba? — component props (documentation). Global: window.AlamMoBa */
export interface HeadlineLine { text: string; /** accent / mint-gradient word */ em?: boolean; /** size multiplier for mixed scale, e.g. 1.3 */ scale?: number }
export interface HeadlineProps { lines: Array<string | HeadlineLine>; /** base font size px (default 96) */ size?: number; /** tilt −5° — POSTS ONLY, never brand book pages */ tilt?: boolean; as?: "h1" | "h2" | "h3" | "div"; className?: string; style?: object }
export interface ChatBubbleProps { /** "bunso" (incoming, left) or "kuya" | "ate" (reply, right, mint) */ from: "bunso" | "kuya" | "ate"; /** optional marker outside the bubble */ flag?: "red" | "safe"; children: any }
export interface ChatThreadProps { children: any; style?: object }
export interface TypingIndicatorProps { /** default "bunso" */ name?: string }
export interface SeenReceiptProps { time?: string }
export interface RedFlagIconProps { size?: number; /** pole color, default currentColor */ poleColor?: string; /** accessible name; omit for decorative */ label?: string }
export interface SafeCheckIconProps { size?: number; label?: string }
export interface TrustMeterProps { /** 0–100 */ value: number; /** default "Bukas-Loob Meter" */ label?: string; /** "Ate" | "Kuya" | "Ate/Kuya" in the tier line */ who?: string; showTier?: boolean }
export interface SandalanBadgeProps { size?: number; text?: string; /** pin gloss highlight */ gloss?: boolean }
export interface QuestionBubbleIconProps { size?: number; variant?: "mint" | "dark" | "white"; label?: string }
export interface SafeExitIconProps { step: "listen" | "proof" | "help"; size?: number; color?: string; stroke?: number; /** Deep Teal rounded tile behind */ tile?: boolean }
export interface HelplineCardProps { /** hotline only */ compact?: boolean; guidance?: string; guidanceContact?: string; style?: object }
export interface StatSpotlightProps { value: string; caption: string; /** always cite: "[Source]" until confirmed */ source?: string; size?: number; style?: object }
export interface ButtonProps { variant?: "primary" | "secondary" | "dark"; href?: string; onClick?: () => void; children: any; className?: string; style?: object }
