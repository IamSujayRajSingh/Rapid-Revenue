// Private admin screens: never indexed. (This is not access control; the API checks the password.)
export const metadata = {
  title: 'Admin',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
}

export default function AdminLayout({ children }) { return children }
