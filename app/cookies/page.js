import PageHero from '@/components/site/page-hero'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({"title":"Cookies Policy","path":"/cookies","description":"How the Rapid Revenue website uses essential, analytics and marketing cookies, and how you can control them."})
export default function CookiesPage() {
  return (
    <main className="bg-background text-heading min-h-screen">
      <PageHero eyebrow="Legal" title="Cookies Policy" subtitle="How we use cookies and similar technologies." breadcrumbs={[{label:'Cookies'}]} />
      <section className="py-16 px-6"><div className="max-w-3xl mx-auto space-y-6 text-[15px] text-body leading-relaxed">
        <p>We use cookies to make our website work, understand how visitors use it, and improve the experience.</p>
        <h2 className="text-2xl font-semibold text-heading pt-4">Types of cookies</h2>
        <p>Essential (required), analytics (usage), and marketing (measuring our ads).</p>
        <h2 className="text-2xl font-semibold text-heading pt-4">Meta Pixel</h2>
        <p>Our <a href="/growth-call" className="text-primary underline underline-offset-4">strategy call page</a> uses the Meta Pixel to show us which Facebook and Instagram ads lead to bookings. It starts when you open that page. Meta receives the page address, the ad you clicked, your IP address, and your browser and device details. If you book a call there, we also tell Meta that a booking was made. We do not send Meta your name, email or phone number.</p>
        <h2 className="text-2xl font-semibold text-heading pt-4">Live chat and booking</h2>
        <p>Our live chat (Tawk.to) and booking calendar (Calendly) are run by other companies, which may set their own cookies.</p>
        <h2 className="text-2xl font-semibold text-heading pt-4">Your control</h2>
        <p>You can block or delete cookies in your browser. Some features may not work. You can also change how Meta uses your activity for ads in the ad preferences of your Facebook or Instagram account.</p>
      </div></section>
    </main>
  )
}
