'use client'

import Image from 'next/image'

import Link from 'next/link'
import { useEffect, useState, useCallback } from 'react'
import AuthModal from './AuthModal'
import { getAuthToken, removeAuthToken, getAuthUser } from './AuthModal'
import { useLocale } from '../context/LocaleContext'
import { api } from '../lib/api'
import { whatsappLink } from '../lib/festival'
import { WhatsAppIcon } from './TicketClient'

export default function Navbar() {
  const { locale, setLocale, t } = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'register' }>({
    open: false,
    mode: 'login',
  })
  const [user, setUser] = useState<{ name?: string; email?: string; role?: string } | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  // Check auth on mount + listen for storage changes
  // Important: We fetch the LIVE role from /api/me so admin changes take effect
  // immediately on next page load (no need for the user to log out/in again).
  const refreshUser = useCallback(async () => {
    const token = getAuthToken()
    if (!token) {
      setUser(null)
      return
    }
    // Show cached info from JWT immediately to avoid flash
    const cached = getAuthUser()
    if (cached) setUser(cached)
    // Then fetch the up-to-date role from the server
    try {
      const me = await api.getMe(token)
      setUser({ name: me.name, email: me.email, role: me.role })
    } catch (err: unknown) {
      // Sadece 401 Unauthorized durumunda token'ı sil; network/CORS hatalarında kullanıcıyı atma
      const isUnauthorized =
        err instanceof Error &&
        (err.message.includes('401') ||
          err.message.includes('Unauthorized') ||
          err.message.includes('Yetkisiz') ||
          err.message.includes('Invalid token') ||
          err.message.includes('Token has expired'))

      if (isUnauthorized) {
        removeAuthToken()
        setUser(null)
      }
      // Network/CORS/timeout hatalarında token'ı koru, kullanıcıyı atma
    }
  }, [])

  useEffect(() => {
    refreshUser()

    // Listen for login/logout from other components (e.g. TicketPurchaseModal)
    const handler = () => refreshUser()
    window.addEventListener('storage', handler)
    window.addEventListener('izf_auth_change', handler)
    return () => {
      window.removeEventListener('storage', handler)
      window.removeEventListener('izf_auth_change', handler)
    }
  }, [refreshUser])

  // Scroll listener for glassmorphism
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleLogout() {
    removeAuthToken()
    setUser(null)
    setMenuOpen(false)
    window.dispatchEvent(new Event('izf_auth_change'))
  }

  function openAuth(mode: 'login' | 'register') {
    setAuthModal({ open: true, mode })
    setMenuOpen(false)
  }

  function handleAuthSuccess() {
    refreshUser()
    window.dispatchEvent(new Event('izf_auth_change'))
  }

  const displayName = user?.name || user?.email?.split('@')[0] || t('nav.userFallback')

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070506]/95 md:bg-[#070506]/85 md:backdrop-blur-md border-b border-[#e8bd55]/25 shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          {/* Left: Logo + site name */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition">
            <Image src="/images/izf-10-logo.png" alt="" width={44} height={44} className="h-11 w-11 drop-shadow-[0_0_10px_rgba(255,224,138,0.35)]" />
            <span className="hidden font-display text-xl italic text-ivory md:inline">Istanbul Zumba Festival</span>
            <span className="sr-only md:hidden">Istanbul Zumba Festival</span>
          </Link>

          {/* Right: Auth buttons or user menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <div className="flex items-center rounded-full bg-white/10 overflow-hidden">
              <button
                onClick={() => setLocale('tr')}
                className={`px-2.5 py-2 text-sm font-bold transition sm:px-3 ${locale === 'tr' ? 'bg-[#e9b949] text-[#2a050c]' : 'text-white/60 hover:text-white'}`}
              >
                TR
              </button>
              <button
                onClick={() => setLocale('en')}
                className={`px-2.5 py-2 text-sm font-bold transition sm:px-3 ${locale === 'en' ? 'bg-[#e9b949] text-[#2a050c]' : 'text-white/60 hover:text-white'}`}
              >
                EN
              </button>
            </div>

            <a
              href={whatsappLink(t('whatsapp.festivalMessage'))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('nav.buyTicket')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] p-2.5 text-sm font-semibold text-[#06240f] transition hover:brightness-110 sm:px-4 sm:py-2"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{t('nav.buyTicket')}</span>
            </a>
            {user ? (
              /* Logged in state */
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e9b949] text-xs font-bold text-[#2a050c]">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block max-w-[100px] truncate">{displayName}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 text-white/60">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-[#2a050c] border border-[#e9b949]/20 shadow-2xl overflow-hidden">
                    <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-white/10 transition"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 text-[#e9b949]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {t('nav.myProfile')}
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        href="/admin"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-white/10 transition"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 text-[#e9b949]">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {t('nav.admin')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-white/10 transition"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Logged out state */
              <>
                <button
                  onClick={() => openAuth('login')}
                  className="whitespace-nowrap rounded-full border border-white/30 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/50 sm:px-4"
                >
                  {t('nav.login')}
                </button>
                <button
                  onClick={() => openAuth('register')}
                  className="hidden whitespace-nowrap rounded-full bg-[#e9b949] px-4 py-2 text-sm font-bold sm:inline-flex text-[#2a050c] transition hover:brightness-110 shadow-lg shadow-[#e9b949]/20"
                >
                  {t('nav.register')}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Click outside to close dropdown */}
        {menuOpen && (
          <div className="fixed inset-0 z-[-1]" onClick={() => setMenuOpen(false)} />
        )}
      </header>

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((v) => ({ ...v, open: false }))}
        onSuccess={handleAuthSuccess}
      />
    </>
  )
}
