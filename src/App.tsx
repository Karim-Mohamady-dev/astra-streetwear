import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  MagnifyingGlass,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  User,
  X,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type ColorId = 'green' | 'black' | 'grey' | 'beige' | 'darkgreen' | 'ivory'
type Kind = 'hoodie' | 'sweatshirt' | 'shoe'
type CartItem = { key: string; id: string; kind: Kind; color: ColorId; size: string; qty: number }

const PRICE = 199
const CART_KEY = 'astra-streetwear-cart'
const ACCOUNT_KEY = 'astra-streetwear-account'

const COLORS: Record<ColorId, { main: string; deep: string; print: string }> = {
  green: { main: '#3f6b4f', deep: '#2c4f39', print: '#f6f3ec' },
  black: { main: '#1c1c1c', deep: '#000000', print: '#f6f3ec' },
  grey: { main: '#d8d8d2', deep: '#b3b3ab', print: '#141414' },
  beige: { main: '#e7dcc4', deep: '#c9bb9a', print: '#141414' },
  darkgreen: { main: '#1e3d2a', deep: '#122a1b', print: '#f6f3ec' },
  ivory: { main: '#f2efe6', deep: '#d5cfbd', print: '#141414' },
}

const PRODUCTS: { id: string; kind: 'hoodie' | 'sweatshirt'; colors: ColorId[]; print: string }[] = [
  { id: 'orbit', kind: 'hoodie', colors: ['green', 'black', 'ivory'], print: 'ORBIT' },
  { id: 'handrail', kind: 'hoodie', colors: ['black', 'green', 'darkgreen'], print: 'ASTRA' },
  { id: 'runway', kind: 'hoodie', colors: ['grey', 'ivory', 'beige'], print: '07' },
  { id: 'sweatshirtPlus', kind: 'sweatshirt', colors: ['beige', 'grey', 'green'], print: 'ASTRA' },
  { id: 'nightRail', kind: 'hoodie', colors: ['darkgreen', 'black'], print: 'ORBIT' },
  { id: 'classic', kind: 'hoodie', colors: ['ivory', 'black', 'green'], print: 'ASTRA' },
  { id: 'atelierHoodie', kind: 'hoodie', colors: ['black', 'grey', 'beige'], print: '01' },
  { id: 'oversized', kind: 'hoodie', colors: ['green', 'darkgreen', 'ivory'], print: 'ASTRA' },
]

const RAIL: { id: string; color: ColorId }[] = [
  { id: 'orbit', color: 'green' },
  { id: 'handrail', color: 'black' },
  { id: 'runway', color: 'grey' },
  { id: 'sweatshirtPlus', color: 'beige' },
  { id: 'nightRail', color: 'darkgreen' },
]

const SHOES: { id: string; color: ColorId; accent: string }[] = [
  { id: 'orbitRunner', color: 'green', accent: '#f6f3ec' },
  { id: 'railCourt', color: 'ivory', accent: '#1c1c1c' },
  { id: 'atelierHigh', color: 'black', accent: '#c9a86a' },
]

const APPAREL_SIZES = ['S', 'M', 'L', 'XL']
const SHOE_SIZES = ['40', '41', '42', '43', '44', '45', '46']

function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.id === 'string' && i.qty > 0) : []
  } catch {
    return []
  }
}

function loadAccount(): { name: string; email: string } | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { name?: string; email?: string }
    return parsed && parsed.name && parsed.email ? { name: parsed.name, email: parsed.email } : null
  } catch {
    return null
  }
}

function HoodieSVG({ color, print, className }: { color: ColorId; print: string; className?: string }) {
  const c = COLORS[color]
  return (
    <svg viewBox="0 0 200 230" className={className} role="img" aria-label={`Hoodie ${print}`}>
      {/* sleeves */}
      <path d="M62 76 L28 114 L42 130 L70 102 Z" fill={c.main} />
      <path d="M138 76 L172 114 L158 130 L130 102 Z" fill={c.main} />
      <path d="M28 114 L42 130 L48 122 L36 108 Z" fill={c.deep} />
      <path d="M172 114 L158 130 L152 122 L164 108 Z" fill={c.deep} />
      {/* hood */}
      <path d="M60 74 Q100 24 140 74 Q140 94 100 94 Q60 94 60 74 Z" fill={c.deep} />
      <path d="M74 72 Q100 44 126 72 Q126 86 100 86 Q74 86 74 72 Z" fill={c.main} />
      {/* body */}
      <path d="M62 74 Q100 60 138 74 L146 196 Q146 208 134 208 L66 208 Q54 208 54 196 Z" fill={c.main} />
      <path d="M54 190 L146 190 L146 196 Q146 208 134 208 L66 208 Q54 208 54 196 Z" fill={c.deep} opacity="0.25" />
      {/* pocket */}
      <path d="M80 152 L120 152 L114 202 L86 202 Z" fill={c.deep} opacity="0.18" />
      <path d="M80 152 L89 170 M120 152 L111 170" stroke={c.deep} strokeWidth="3" strokeLinecap="round" />
      {/* drawstrings */}
      <path d="M92 98 L89 124 M108 98 L111 124" stroke={c.deep} strokeWidth="3" strokeLinecap="round" />
      <circle cx="89" cy="126" r="3" fill={c.deep} />
      <circle cx="111" cy="126" r="3" fill={c.deep} />
      {/* chest print */}
      <text x="100" y="136" textAnchor="middle" fontFamily="Archivo, Manrope, sans-serif" fontSize={print.length > 4 ? 15 : 19} fontWeight="800" letterSpacing="2" fill={c.print}>
        {print}
      </text>
    </svg>
  )
}

function ShoeSVG({ color, accent, className }: { color: ColorId; accent: string; className?: string }) {
  const c = COLORS[color]
  return (
    <svg viewBox="0 0 220 120" className={className} role="img" aria-label="Shoe">
      {/* sole */}
      <path d="M14 92 Q10 106 26 106 L196 106 Q212 106 210 92 L206 84 L22 84 Z" fill="#141414" />
      <path d="M22 98 L206 98" stroke="#f6f3ec" strokeWidth="2" opacity="0.35" />
      {/* upper */}
      <path d="M22 84 L36 52 Q42 40 58 42 L94 48 Q122 52 152 44 L186 38 Q204 36 206 54 L208 84 Z" fill={c.main} />
      <path d="M22 84 L36 52 Q42 40 58 42 L64 44 L40 84 Z" fill={c.deep} opacity="0.45" />
      {/* stripe */}
      <path d="M96 50 L150 42 L152 52 L98 60 Z" fill={accent} />
      {/* laces */}
      <path d="M96 50 L108 62 M108 48 L120 60 M120 46 L132 58" stroke={c.deep} strokeWidth="3" strokeLinecap="round" />
      {/* heel tab */}
      <path d="M196 40 L206 54 L208 84 L196 84 Z" fill={c.deep} opacity="0.5" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [cart, setCart] = useState<CartItem[]>(() => loadCart())
  const [account, setAccount] = useState<{ name: string; email: string } | null>(() => loadAccount())
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'done'>('cart')
  const [orderNo, setOrderNo] = useState('')
  const [quickId, setQuickId] = useState<string | null>(null)
  const [quickKind, setQuickKind] = useState<Kind>('hoodie')
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | 'hoodie' | 'sweatshirt'>('all')
  const [colorFilter, setColorFilter] = useState<ColorId | 'all'>('all')
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const [trackW, setTrackW] = useState(0)
  const railRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; address?: string }>({})
  const [accName, setAccName] = useState('')
  const [accEmail, setAccEmail] = useState('')
  const [accErrors, setAccErrors] = useState<{ name?: string; email?: string }>({})
  const [newsEmail, setNewsEmail] = useState('')
  const [newsState, setNewsState] = useState<'idle' | 'done' | 'error'>('idle')

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('astra-streetwear-lang', lang)
    } catch {
      // ignore
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(id)
  }, [toast])

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackW(trackRef.current.scrollWidth)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(0.5)
      return
    }
    let raf = 0
    const update = () => {
      const el = railRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = rect.height - vh
      const p = total > 0 ? (vh - rect.top) / total : 1
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.qty * PRICE, 0), [cart])

  const railShift = useMemo(() => {
    const overflow = Math.max(0, trackW - window.innerWidth + 96)
    return -progress * overflow
  }, [progress, trackW])

  const focusIdx = hoverIdx ?? Math.round(progress * (RAIL.length - 1))
  const focusPiece = RAIL[Math.min(RAIL.length - 1, Math.max(0, focusIdx))]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      if (typeFilter !== 'all' && p.kind !== typeFilter) return false
      if (colorFilter !== 'all' && !p.colors.includes(colorFilter)) return false
      if (!q) return true
      const hay = `${t(`products.items.${p.id}.name`)} ${t(`products.items.${p.id}.desc`)} ${p.print}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, typeFilter, colorFilter, t])

  function showToast(msg: string) {
    setToast(msg)
  }

  function addToCart(id: string, kind: Kind, color: ColorId, size: string) {
    const key = `${id}|${color}|${size}`
    setCart((prev) => {
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { key, id, kind, color, size, qty: 1 }]
    })
    showToast(t('quickview.added'))
  }

  function setQty(key: string, qty: number) {
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))))
  }

  function openQuick(id: string, kind: Kind) {
    setQuickId(id)
    setQuickKind(kind)
  }

  function submitCheckout() {
    const e: { name?: string; email?: string; address?: string } = {}
    if (!name.trim()) e.name = t('cart.nameError')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = t('cart.emailError')
    if (!address.trim()) e.address = t('cart.addressError')
    setErrors(e)
    if (Object.keys(e).length > 0) return
    const no = `ASTR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    setOrderNo(no)
    setCart([])
    setCheckoutStep('done')
  }

  function submitAccount() {
    const e: { name?: string; email?: string } = {}
    if (!accName.trim()) e.name = t('account.nameError')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accEmail.trim())) e.email = t('account.emailError')
    setAccErrors(e)
    if (Object.keys(e).length > 0) return
    const acc = { name: accName.trim(), email: accEmail.trim() }
    setAccount(acc)
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc))
    } catch {
      // ignore
    }
    setAccountOpen(false)
  }

  function signOut() {
    setAccount(null)
    try {
      localStorage.removeItem(ACCOUNT_KEY)
    } catch {
      // ignore
    }
    setAccountOpen(false)
  }

  function submitNewsletter() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsState('error')
      return
    }
    setNewsState('done')
  }

  const quickProduct = quickId ? PRODUCTS.find((p) => p.id === quickId) : undefined
  const quickShoe = quickId ? SHOES.find((s) => s.id === quickId) : undefined

  return (
    <div id="top" className="min-h-screen bg-[#f6f3ec] text-[#111]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b-2 border-black bg-[#f6f3ec]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="font-display text-2xl font-black tracking-[0.2em] text-black">
            ASTRA
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#top" className="hover:underline">{t('nav.home')}</a>
            <a href="#orbit" className="hover:underline">{t('nav.orbit')}</a>
            <a href="#rail" className="hover:underline">{t('nav.handrail')}</a>
            <a href="#collection" className="hover:underline">{t('nav.runway')}</a>
            <a href="#atelier" className="hover:underline">{t('nav.atelier')}</a>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="rounded-full p-2 hover:bg-black/5"
              aria-label={t('nav.search')}
            >
              <MagnifyingGlass size={20} weight="bold" />
            </button>
            <button
              onClick={() => setAccountOpen(true)}
              className="rounded-full p-2 hover:bg-black/5"
              aria-label={t('nav.account')}
            >
              <User size={20} weight="bold" />
            </button>
            <button
              onClick={() => {
                setCheckoutStep('cart')
                setDrawerOpen(true)
              }}
              className="relative rounded-full p-2 hover:bg-black/5"
              aria-label={t('nav.bag')}
            >
              <ShoppingBag size={20} weight="bold" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="rounded-full border border-black px-3 py-1.5 text-xs font-bold hover:bg-black hover:text-white"
            >
              {t('common.language')}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="border-t border-black/10 px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-7xl items-center gap-3">
              <MagnifyingGlass size={18} weight="bold" className="shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
                }}
                placeholder={t('filters.searchPlaceholder')}
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-black/40"
              />
              <button onClick={() => setQuery('')} className="text-xs font-bold underline">
                {t('common.close')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="orbit" className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-16">
        <p className="text-xs font-bold tracking-[0.3em] text-black/70">{t('hero.badge')}</p>
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h1 className="font-display text-[clamp(3.5rem,10vw,8rem)] font-black leading-[0.9] tracking-tight">
              {t('hero.titleA')}
              <span className="block text-transparent" style={{ WebkitTextStroke: '2px #111' }}>
                {t('hero.titleB')}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium text-black/70 sm:text-lg">{t('hero.sub')}</p>
            <p className="mt-3 text-sm font-bold">{t('hero.note')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#rail"
                className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white hover:bg-black/80"
              >
                {t('hero.ctaRail')} <ArrowDown size={16} weight="bold" />
              </a>
              <a
                href="#collection"
                className="inline-flex items-center gap-2 rounded-full border-2 border-black px-6 py-3 text-sm font-bold hover:bg-black hover:text-white"
              >
                {t('hero.ctaCollection')} <ArrowRight size={16} weight="bold" />
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-[8px_8px_0_#111]">
              <HoodieSVG color="green" print="ASTRA" className="h-auto w-full" />
              <div className="mt-2 flex items-center justify-between border-t-2 border-black pt-3">
                <span className="text-sm font-bold">{t('products.items.handrail.name')}</span>
                <span className="rounded-full border border-black px-2 py-0.5 text-xs font-bold">$199.00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rail — scroll-driven */}
      <section id="rail" ref={railRef} className="relative h-[300vh] border-y-2 border-black bg-white">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-4 pt-20 sm:px-6">
            <div>
              <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">{t('rail.title')}</h2>
              <p className="mt-2 text-sm font-semibold text-black/60">{t('rail.hint')}</p>
            </div>
            <p className="hidden text-sm font-bold sm:block">
              {t('rail.scroll')} — {Math.round(progress * 100)}%
            </p>
          </div>

          <div className="relative mt-6 flex-1" dir="ltr">
            {/* rail bar */}
            <div className="absolute left-0 right-0 top-2 h-1.5 bg-black" />
            <div
              ref={trackRef}
              className="rail-track absolute top-0 flex items-start gap-10 px-6 ease-base sm:gap-16"
              style={{ transform: `translateX(${railShift}px)`, transitionDuration: '120ms' }}
            >
              {RAIL.map((piece, i) => {
                const product = PRODUCTS.find((p) => p.id === piece.id)!
                const hovered = hoverIdx === i
                const sway = (progress - 0.5) * 5
                return (
                  <button
                    key={piece.id}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(null)}
                    onFocus={() => setHoverIdx(i)}
                    onBlur={() => setHoverIdx(null)}
                    onClick={() => openQuick(piece.id, product.kind)}
                    className="group w-[240px] shrink-0 text-center outline-none sm:w-[300px]"
                    style={{
                      transform: `perspective(900px) rotateY(${hovered ? 10 : sway}deg) rotate(${hovered ? -1 : sway * 0.4}deg) scale(${hovered ? 1.04 : 1})`,
                      transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
                    }}
                    aria-label={t(`products.items.${piece.id}.name`)}
                  >
                    {/* hook */}
                    <span className="mx-auto block h-10 w-0.5 bg-black" />
                    <span className="mx-auto -mt-1 block h-4 w-4 rounded-full border-[3px] border-black bg-white" />
                    <HoodieSVG color={piece.color} print={product.print} className="h-auto w-full drop-shadow-[0_18px_18px_rgba(0,0,0,0.18)]" />
                    <span className="mt-2 inline-block rounded-full border-2 border-black bg-[#f6f3ec] px-3 py-1 text-xs font-black tracking-wide">
                      $199
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-4 pb-8 sm:px-6">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-black/50">
                {focusIdx + 1} {t('rail.of')} {RAIL.length}
              </p>
              <p className="font-display text-2xl font-black sm:text-3xl">
                {t(`products.items.${focusPiece.id}.name`)} — $199.00
              </p>
            </div>
            <div className="max-w-sm text-right">
              <p className="text-sm font-semibold text-black/70">{t('rail.craft')}</p>
              <a href="#collection" className="mt-1 inline-block text-sm font-black underline underline-offset-4">
                {t('rail.craftLink')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collection grid */}
      <section id="collection" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">{t('hero.ctaCollection')}</h2>
        <p className="mt-2 text-sm font-semibold text-black/60">{t('hero.note')}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('filters.searchPlaceholder')}
            className="min-w-[220px] flex-1 rounded-full border-2 border-black bg-white px-4 py-2.5 text-sm font-medium outline-none placeholder:text-black/40"
          />
          <div className="flex gap-2">
            {(['all', 'hoodie', 'sweatshirt'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={`rounded-full border-2 border-black px-4 py-2 text-xs font-bold ${typeFilter === f ? 'bg-black text-white' : 'bg-white'}`}
              >
                {f === 'all' ? t('filters.all') : f === 'hoodie' ? t('filters.hoodies') : t('filters.sweatshirts')}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold">{t('filters.color')}:</span>
            {(['all', 'green', 'black', 'grey', 'beige', 'darkgreen', 'ivory'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setColorFilter(c)}
                aria-label={c === 'all' ? t('filters.all') : t(`colors.${c}`)}
                title={c === 'all' ? t('filters.all') : t(`colors.${c}`)}
                className={`h-7 w-7 rounded-full border-2 ${colorFilter === c ? 'border-black ring-2 ring-black/30' : 'border-black/30'}`}
                style={c === 'all' ? { background: 'conic-gradient(#3f6b4f 0 20%, #1c1c1c 0 40%, #d8d8d2 0 60%, #e7dcc4 0 80%, #1e3d2a 0 100%)' } : { background: COLORS[c].main }}
              />
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border-2 border-dashed border-black/30 p-10 text-center">
            <p className="text-lg font-bold">{t('filters.noResults')}</p>
            <p className="mt-1 text-sm font-medium text-black/60">{t('filters.noResultsHint')}</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {filtered.map((p) => (
              <article key={p.id} className="group rounded-3xl border-2 border-black bg-white p-4 shadow-[5px_5px_0_#111]">
                <button onClick={() => openQuick(p.id, p.kind)} className="block w-full" aria-label={t(`products.items.${p.id}.name`)}>
                  <HoodieSVG color={p.colors[0]} print={p.print} className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.04] group-hover:-rotate-1" />
                </button>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black leading-tight">{t(`products.items.${p.id}.name`)}</h3>
                    <p className="mt-1 line-clamp-2 text-xs font-medium text-black/60">{t(`products.items.${p.id}.desc`)}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-black px-2 py-0.5 text-xs font-bold text-white">{t(`products.prices.${p.id}`)}</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {p.colors.map((c) => (
                    <span key={c} title={t(`colors.${c}`)} className="h-4 w-4 rounded-full border border-black/40" style={{ background: COLORS[c].main }} />
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => openQuick(p.id, p.kind)}
                    className="flex-1 rounded-full border-2 border-black py-2 text-xs font-bold hover:bg-black hover:text-white"
                  >
                    {t('quickview.title')}
                  </button>
                  <button
                    onClick={() => addToCart(p.id, p.kind, p.colors[0], 'M')}
                    className="rounded-full bg-black p-2 text-white hover:bg-black/80"
                    aria-label={`${t('cart.add')} — ${t(`products.items.${p.id}.name`)}`}
                  >
                    <Plus size={16} weight="bold" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Craft */}
      <section className="border-y-2 border-black bg-black text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">{t('craft.title')}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {(['fleece', 'oversized', 'last'] as const).map((k) => (
              <div key={k} className="rounded-3xl border-2 border-white/25 p-6">
                <p className="font-display text-lg font-black">{t(`craft.items.${k}.title`)}</p>
                <p className="mt-2 text-sm font-medium text-white/70">{t(`craft.items.${k}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shoe Atelier */}
      <section id="atelier" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">{t('atelier.title')}</h2>
        <p className="mt-2 max-w-xl text-sm font-semibold text-black/60">{t('atelier.sub')}</p>
        <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-3">
          {SHOES.map((s) => (
            <article key={s.id} className="rounded-3xl border-2 border-black bg-white p-5 shadow-[5px_5px_0_#111]">
              <button onClick={() => openQuick(s.id, 'shoe')} className="block w-full" aria-label={t(`shoes.items.${s.id}.name`)}>
                <ShoeSVG color={s.color} accent={s.accent} className="h-auto w-full" />
              </button>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-black">{t(`shoes.items.${s.id}.name`)}</h3>
                  <p className="mt-1 text-xs font-medium text-black/60">{t(`shoes.items.${s.id}.desc`)}</p>
                </div>
                <span className="shrink-0 rounded-full bg-black px-2 py-0.5 text-xs font-bold text-white">{t(`shoes.prices.${s.id}`)}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => openQuick(s.id, 'shoe')}
                  className="flex-1 rounded-full border-2 border-black py-2 text-xs font-bold hover:bg-black hover:text-white"
                >
                  {t('quickview.title')}
                </button>
                <button
                  onClick={() => addToCart(s.id, 'shoe', s.color, '42')}
                  className="rounded-full bg-black p-2 text-white hover:bg-black/80"
                  aria-label={`${t('atelier.add')} — ${t(`shoes.items.${s.id}.name`)}`}
                >
                  <Plus size={16} weight="bold" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-black tracking-[0.2em]">ASTRA</p>
            <p className="mt-2 text-sm font-medium text-black/60">{t('footer.tagline')}</p>
            <p className="mt-4 text-xs font-medium leading-relaxed text-black/50">{t('footer.demo')}</p>
          </div>
          <div>
            <p className="text-sm font-black">{t('footer.linksTitle')}</p>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li><a href="#rail" className="hover:underline">{t('nav.handrail')}</a></li>
              <li><a href="#collection" className="hover:underline">{t('nav.runway')}</a></li>
              <li><a href="#atelier" className="hover:underline">{t('nav.atelier')}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-black">{t('footer.newsletter')}</p>
            {newsState === 'done' ? (
              <p className="mt-3 flex items-start gap-2 text-sm font-bold text-green-700">
                <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0" /> {t('footer.newsletterDone')}
              </p>
            ) : (
              <form
                className="mt-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  submitNewsletter()
                }}
              >
                <div className="flex overflow-hidden rounded-full border-2 border-black">
                  <input
                    value={newsEmail}
                    onChange={(e) => {
                      setNewsEmail(e.target.value)
                      setNewsState('idle')
                    }}
                    placeholder={t('footer.newsletterPlaceholder')}
                    className="w-full px-4 py-2.5 text-sm font-medium outline-none placeholder:text-black/40"
                  />
                  <button type="submit" className="shrink-0 bg-black px-4 text-sm font-bold text-white">
                    →
                  </button>
                </div>
                {newsState === 'error' && <p className="mt-2 text-xs font-bold text-red-600">{t('footer.newsletterError')}</p>}
              </form>
            )}
          </div>
        </div>
        <p className="border-t border-black/10 py-4 text-center text-xs font-semibold text-black/50">{t('footer.rights')}</p>
      </footer>

      {/* Quick view modal */}
      {quickId && (quickProduct || quickShoe) && (
        <QuickView
          t={t}
          product={quickProduct}
          shoe={quickShoe}
          onClose={() => setQuickId(null)}
          onAdd={(color, size) => {
            addToCart(quickId, quickKind, color, size)
            setQuickId(null)
            setCheckoutStep('cart')
            setDrawerOpen(true)
          }}
        />
      )}

      {/* Cart drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setDrawerOpen(false)}>
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#f6f3ec] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-black px-5 py-4">
              <h2 className="font-display text-xl font-black">{t('cart.title')}</h2>
              <button onClick={() => setDrawerOpen(false)} className="rounded-full p-2 hover:bg-black/5" aria-label={t('common.close')}>
                <X size={20} weight="bold" />
              </button>
            </div>

            {checkoutStep === 'done' ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <CheckCircle size={56} weight="fill" className="text-green-700" />
                <h3 className="mt-4 font-display text-2xl font-black">{t('cart.confirmTitle')}</h3>
                <p className="mt-2 text-sm font-medium text-black/60">{t('cart.confirmBody')}</p>
                <p className="mt-4 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-black">
                  {t('cart.orderNumber')}: {orderNo}
                </p>
                <button
                  onClick={() => {
                    setDrawerOpen(false)
                    setCheckoutStep('cart')
                  }}
                  className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-bold text-white"
                >
                  {t('cart.continue')}
                </button>
              </div>
            ) : checkoutStep === 'form' ? (
              <div className="flex-1 overflow-y-auto px-5 py-5">
                <p className="rounded-2xl border border-black/20 bg-white p-3 text-xs font-semibold text-black/60">{t('cart.demoNote')}</p>
                <label className="mt-5 block text-xs font-black">{t('cart.name')}</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-sm font-medium outline-none"
                />
                {errors.name && <p className="mt-1 text-xs font-bold text-red-600">{errors.name}</p>}
                <label className="mt-4 block text-xs font-black">{t('cart.email')}</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-sm font-medium outline-none"
                />
                {errors.email && <p className="mt-1 text-xs font-bold text-red-600">{errors.email}</p>}
                <label className="mt-4 block text-xs font-black">{t('cart.address')}</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-sm font-medium outline-none"
                />
                {errors.address && <p className="mt-1 text-xs font-bold text-red-600">{errors.address}</p>}
                <button onClick={submitCheckout} className="mt-6 w-full rounded-full bg-black py-3 text-sm font-bold text-white">
                  {t('cart.placeOrder')} — {formatPrice(subtotal)}
                </button>
                <button onClick={() => setCheckoutStep('cart')} className="mt-3 w-full text-center text-xs font-bold underline">
                  ← {t('cart.title')}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {cart.length === 0 ? (
                    <div className="py-16 text-center">
                      <ShoppingBag size={40} weight="bold" className="mx-auto text-black/30" />
                      <p className="mt-3 font-bold">{t('cart.empty')}</p>
                      <p className="mt-1 text-sm font-medium text-black/60">{t('cart.emptyHint')}</p>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {cart.map((item) => {
                        const isShoe = item.kind === 'shoe'
                        const label = isShoe
                          ? t(`shoes.items.${item.id}.name`)
                          : t(`products.items.${item.id}.name`)
                        const product = PRODUCTS.find((p) => p.id === item.id)
                        const shoe = SHOES.find((s) => s.id === item.id)
                        return (
                          <li key={item.key} className="flex gap-3 rounded-2xl border-2 border-black bg-white p-3">
                            <div className="w-16 shrink-0">
                              {isShoe ? (
                                <ShoeSVG color={item.color} accent={shoe?.accent ?? '#f6f3ec'} className="h-auto w-full" />
                              ) : (
                                <HoodieSVG color={item.color} print={product?.print ?? 'ASTRA'} className="h-auto w-full" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-black leading-tight">{label}</p>
                              <p className="mt-0.5 text-xs font-semibold text-black/60">
                                {t(`colors.${item.color}`)} · {item.size}
                              </p>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="flex items-center gap-2 rounded-full border border-black/30 px-1 py-0.5">
                                  <button onClick={() => setQty(item.key, item.qty - 1)} className="p-1" aria-label={t('cart.remove')}>
                                    <Minus size={14} weight="bold" />
                                  </button>
                                  <span className="min-w-5 text-center text-xs font-black">{item.qty}</span>
                                  <button onClick={() => setQty(item.key, item.qty + 1)} className="p-1" aria-label={t('cart.qty')}>
                                    <Plus size={14} weight="bold" />
                                  </button>
                                </div>
                                <span className="text-sm font-black">{formatPrice(item.qty * PRICE)}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => setQty(item.key, 0)}
                              className="self-start rounded-full p-1.5 hover:bg-black/5"
                              aria-label={t('cart.remove')}
                            >
                              <Trash size={16} weight="bold" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
                {cart.length > 0 && (
                  <div className="border-t-2 border-black px-5 py-4">
                    <div className="flex justify-between text-sm font-bold">
                      <span>{t('cart.subtotal')}</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="mt-1 flex justify-between text-base font-black">
                      <span>{t('cart.total')}</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <button
                      onClick={() => setCheckoutStep('form')}
                      className="mt-4 w-full rounded-full bg-black py-3 text-sm font-bold text-white"
                    >
                      {t('cart.checkout')}
                    </button>
                    <button onClick={() => setCart([])} className="mt-2 w-full text-center text-xs font-bold text-black/60 underline">
                      {t('cart.clear')}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Account modal */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setAccountOpen(false)}>
          <div className="w-full max-w-sm rounded-3xl border-2 border-black bg-[#f6f3ec] p-6 shadow-[8px_8px_0_#111]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-black">{t('account.title')}</h2>
              <button onClick={() => setAccountOpen(false)} className="rounded-full p-2 hover:bg-black/5" aria-label={t('common.close')}>
                <X size={20} weight="bold" />
              </button>
            </div>
            {account ? (
              <div className="mt-4">
                <p className="text-sm font-bold">
                  {t('account.welcome')}, {account.name}
                </p>
                <p className="mt-1 text-sm font-medium text-black/60">
                  {t('account.signedInAs')}: {account.email}
                </p>
                <button onClick={signOut} className="mt-5 w-full rounded-full border-2 border-black py-2.5 text-sm font-bold hover:bg-black hover:text-white">
                  {t('account.signOut')}
                </button>
              </div>
            ) : (
              <div className="mt-4">
                <label className="block text-xs font-black">{t('account.name')}</label>
                <input
                  value={accName}
                  onChange={(e) => setAccName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-sm font-medium outline-none"
                />
                {accErrors.name && <p className="mt-1 text-xs font-bold text-red-600">{accErrors.name}</p>}
                <label className="mt-4 block text-xs font-black">{t('account.email')}</label>
                <input
                  value={accEmail}
                  onChange={(e) => setAccEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-sm font-medium outline-none"
                />
                {accErrors.email && <p className="mt-1 text-xs font-bold text-red-600">{accErrors.email}</p>}
                <button onClick={submitAccount} className="mt-5 w-full rounded-full bg-black py-3 text-sm font-bold text-white">
                  {t('account.signIn')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-black px-5 py-3 text-sm font-bold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  )
}

function QuickView({
  t,
  product,
  shoe,
  onClose,
  onAdd,
}: {
  t: (path: string) => string
  product?: { id: string; kind: 'hoodie' | 'sweatshirt'; colors: ColorId[]; print: string }
  shoe?: { id: string; color: ColorId; accent: string }
  onClose: () => void
  onAdd: (color: ColorId, size: string) => void
}) {
  const colors = product ? product.colors : shoe ? [shoe.color] : []
  const sizes = shoe ? SHOE_SIZES : APPAREL_SIZES
  const [color, setColor] = useState<ColorId>(colors[0])
  const [size, setSize] = useState<string | null>(null)
  const [sizeError, setSizeError] = useState(false)

  const id = product?.id ?? shoe?.id ?? ''
  const name = product ? t(`products.items.${id}.name`) : t(`shoes.items.${id}.name`)
  const desc = product ? t(`products.items.${id}.desc`) : t(`shoes.items.${id}.desc`)
  const print = product?.print ?? 'ASTRA'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-black bg-[#f6f3ec] p-6 shadow-[8px_8px_0_#111]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <h2 className="font-display text-xl font-black">{t('quickview.title')}</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-black/5" aria-label={t('common.close')}>
            <X size={20} weight="bold" />
          </button>
        </div>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border-2 border-black bg-white p-4">
            {shoe ? (
              <ShoeSVG color={color} accent={shoe.accent} className="h-auto w-full" />
            ) : (
              <HoodieSVG color={color} print={print} className="h-auto w-full" />
            )}
          </div>
          <div>
            <h3 className="font-display text-2xl font-black">{name}</h3>
            <p className="mt-1 text-sm font-medium text-black/60">{desc}</p>
            <p className="mt-3 text-xl font-black">$199.00</p>

            <p className="mt-5 text-xs font-black">{t('quickview.color')}</p>
            <div className="mt-2 flex gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  aria-label={t(`colors.${c}`)}
                  title={t(`colors.${c}`)}
                  className={`h-9 w-9 rounded-full border-2 ${color === c ? 'border-black ring-2 ring-black/30' : 'border-black/30'}`}
                  style={{ background: COLORS[c].main }}
                />
              ))}
            </div>
            <p className="mt-1 text-xs font-semibold text-black/60">{t(`colors.${color}`)}</p>

            <p className="mt-5 text-xs font-black">{t('quickview.size')}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s)
                    setSizeError(false)
                  }}
                  className={`min-w-11 rounded-full border-2 border-black px-3 py-2 text-xs font-bold ${size === s ? 'bg-black text-white' : 'bg-white'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && <p className="mt-2 text-xs font-bold text-red-600">{t('quickview.selectSize')}</p>}

            <button
              onClick={() => {
                if (!size) {
                  setSizeError(true)
                  return
                }
                onAdd(color, size)
              }}
              className="mt-6 w-full rounded-full bg-black py-3 text-sm font-bold text-white hover:bg-black/80"
            >
              {t('quickview.add')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
