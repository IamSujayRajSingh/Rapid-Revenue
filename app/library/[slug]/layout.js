// Resource detail pages load their content in the browser from the API, so the initial HTML
// has no unique title or content. Keep them out of the index until they are server-rendered.
export const metadata = {
  title: 'Resource',
  robots: { index: false, follow: true },
}

export default function ResourceLayout({ children }) { return children }
