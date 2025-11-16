import './globals.css'
import localFont from 'next/font/local'

// SF Pro Rounded через next/font
const sfProRounded = localFont({
  src: '../public/fonts/sf-pro-rounded/SF_Pro_Rounded_Regular.ttf',
  display: 'swap',
})

export const metadata = {
  title: 'Lengua8',
  description: 'Learn languages with AI tutor',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sfProRounded.className}>
      {/* Для SF Pro Display будет использоваться css через font-family */}
      <body style={{ fontFamily: "'SF Pro Display', sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
