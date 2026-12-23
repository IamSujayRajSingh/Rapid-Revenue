'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'

// Tawk.to live chat (owner's snippet). Left out of /admin so no third-party script runs beside the
// admin password. It sits bottom left, away from the WhatsApp and booking buttons on the right, and
// above the booking bar on phones. /growth-call has its booking button on the left, so there it sits
// on the right, above the booking bar on phones.
const SITE_POSITION = {
  desktop: { position: 'bl', xOffset: 20, yOffset: 20 },
  mobile: { position: 'bl', xOffset: 12, yOffset: 90 },
}
const LANDING_POSITION = {
  desktop: { position: 'br', xOffset: 20, yOffset: 20 },
  mobile: { position: 'br', xOffset: 12, yOffset: 90 },
}

export default function LiveChat() {
  const path = usePathname() || ''
  if (path.startsWith('/admin')) return null
  const visibility = path.startsWith('/growth-call') ? LANDING_POSITION : SITE_POSITION
  return (
    <Script id="tawk-to" strategy="afterInteractive">
      {`var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
Tawk_API.customStyle=${JSON.stringify({ visibility })};
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6b2ad974bf9341440e62d1d4/1kafm2ruv';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();`}
    </Script>
  )
}
