export default function Brandmark({ size = 200, opacity = 1 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
      <rect x="5" y="5" width="40" height="40" rx="6" fill="#6BA8C4"/>
      <rect x="55" y="5" width="40" height="40" rx="6" fill="#4C90B7"/>
      <rect x="105" y="5" width="40" height="40" rx="6" fill="#326B8A"/>
      <rect x="155" y="5" width="40" height="40" rx="6" fill="#1A2E4A"/>
      <rect x="5" y="55" width="40" height="40" rx="6" fill="#8BBFD4"/>
      <rect x="55" y="55" width="40" height="40" rx="6" fill="#6BA8C4"/>
      <rect x="105" y="55" width="40" height="40" rx="6" fill="#4C90B7"/>
      <rect x="155" y="55" width="40" height="40" rx="6" fill="#326B8A"/>
      <rect x="5" y="105" width="40" height="40" rx="6" fill="#AAD1E3"/>
      <rect x="55" y="105" width="40" height="40" rx="6" fill="#8BBFD4"/>
      <rect x="105" y="105" width="40" height="40" rx="6" fill="#6BA8C4"/>
      <rect x="155" y="105" width="40" height="40" rx="6" fill="#4C90B7"/>
      <rect x="5" y="155" width="40" height="40" rx="6" fill="#C8E0EE"/>
      <rect x="55" y="155" width="40" height="40" rx="6" fill="#AAD1E3"/>
      <rect x="105" y="155" width="40" height="40" rx="6" fill="#8BBFD4"/>
      <rect x="155" y="155" width="40" height="40" rx="6" fill="#6BA8C4"/>
    </svg>
  )
}

export function BrandmarkWhite({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="5" width="40" height="40" rx="6" fill="rgba(255,255,255,0.35)"/>
      <rect x="55" y="5" width="40" height="40" rx="6" fill="rgba(255,255,255,0.45)"/>
      <rect x="105" y="5" width="40" height="40" rx="6" fill="rgba(255,255,255,0.55)"/>
      <rect x="155" y="5" width="40" height="40" rx="6" fill="rgba(255,255,255,0.65)"/>
      <rect x="5" y="55" width="40" height="40" rx="6" fill="rgba(255,255,255,0.3)"/>
      <rect x="55" y="55" width="40" height="40" rx="6" fill="rgba(255,255,255,0.35)"/>
      <rect x="105" y="55" width="40" height="40" rx="6" fill="rgba(255,255,255,0.45)"/>
      <rect x="155" y="55" width="40" height="40" rx="6" fill="rgba(255,255,255,0.55)"/>
      <rect x="5" y="105" width="40" height="40" rx="6" fill="rgba(255,255,255,0.25)"/>
      <rect x="55" y="105" width="40" height="40" rx="6" fill="rgba(255,255,255,0.3)"/>
      <rect x="105" y="105" width="40" height="40" rx="6" fill="rgba(255,255,255,0.35)"/>
      <rect x="155" y="105" width="40" height="40" rx="6" fill="rgba(255,255,255,0.45)"/>
      <rect x="5" y="155" width="40" height="40" rx="6" fill="rgba(255,255,255,0.2)"/>
      <rect x="55" y="155" width="40" height="40" rx="6" fill="rgba(255,255,255,0.25)"/>
      <rect x="105" y="155" width="40" height="40" rx="6" fill="rgba(255,255,255,0.3)"/>
      <rect x="155" y="155" width="40" height="40" rx="6" fill="rgba(255,255,255,0.35)"/>
    </svg>
  )
}
