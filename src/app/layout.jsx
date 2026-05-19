import './globals.css'
import 'quill/dist/quill.snow.css'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import AuthInitializer from '../components/AuthInitializer'
import Providers from './providers'

export const metadata = {
  title: 'Blog App',
  description: 'A blog app powered by Next.js and Postgres',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthInitializer>
            <div className="flex min-h-screen flex-col bg-gray-50">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </AuthInitializer>
        </Providers>
      </body>
    </html>
  )
}
