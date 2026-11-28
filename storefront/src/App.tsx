import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  ChevronDown,
  Headphones,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  Zap,
} from 'lucide-react'
import AdminPanel from './AdminPanel'
import { getSavedTemplate, TEMPLATE_STORAGE_KEY, type StoreTemplateId } from './templates'

type Product = {
  id: number
  name: string
  subtitle: string
  category: string
  price: number
  previousPrice: number
  rating: string
  reviews: number
  image: string
  color: string
  badge?: string
  badgeTone?: 'green' | 'purple' | 'orange'
}

const products: Product[] = [
  {
    id: 1,
    name: 'هدفون بی‌سیم سونی',
    subtitle: 'مدل WH-1000XM5',
    category: 'دیجیتال',
    price: 12890000,
    previousPrice: 14990000,
    rating: '۴.۹',
    reviews: 248,
    image:
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85',
    color: 'lavender',
    badge: 'پرفروش',
    badgeTone: 'purple',
  },
  {
    id: 2,
    name: 'ساعت هوشمند سامسونگ',
    subtitle: 'Galaxy Watch 6',
    category: 'دیجیتال',
    price: 8460000,
    previousPrice: 9900000,
    rating: '۴.۸',
    reviews: 186,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
    color: 'mint',
    badge: '۱۵٪ تخفیف',
    badgeTone: 'green',
  },
  {
    id: 3,
    name: 'اسپیکر بلوتوثی جی‌بی‌ال',
    subtitle: 'Flip 6 ضدآب',
    category: 'دیجیتال',
    price: 5720000,
    previousPrice: 6400000,
    rating: '۴.۷',
    reviews: 129,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85',
    color: 'peach',
    badge: 'انتخاب ناوا',
    badgeTone: 'orange',
  },
  {
    id: 4,
    name: 'دوربین چاپ سریع فوجی',
    subtitle: 'Instax Mini 12',
    category: 'خانه و سبک زندگی',
    price: 6890000,
    previousPrice: 7450000,
    rating: '۴.۶',
    reviews: 98,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85',
    color: 'blue',
  },
  {
    id: 5,
    name: 'چراغ رومیزی مینیمال',
    subtitle: 'طراحی مدرن، نور گرم',
    category: 'خانه و سبک زندگی',
    price: 2140000,
    previousPrice: 2650000,
    rating: '۴.۸',
    reviews: 74,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85',
    color: 'cream',
    badge: 'جدید',
    badgeTone: 'purple',
  },
  {
    id: 6,
    name: 'کیبورد مکانیکال لاجیتک',
    subtitle: 'MX Mechanical Mini',
    category: 'دیجیتال',
    price: 7390000,
    previousPrice: 8200000,
    rating: '۴.۹',
    reviews: 152,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85',
    color: 'mint',
  },
  {
    id: 7,
    name: 'عینک آفتابی کلاسیک',
    subtitle: 'فریم سبک و مقاوم',
    category: 'مد و پوشیدنی',
    price: 1860000,
    previousPrice: 2390000,
    rating: '۴.۵',
    reviews: 63,
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85',
    color: 'peach',
  },
  {
    id: 8,
    name: 'کوله‌پشتی روزمره',
    subtitle: 'جادار، سبک و ضدآب',
    category: 'مد و پوشیدنی',
    price: 2970000,
    previousPrice: 3490000,
    rating: '۴.۷',
    reviews: 81,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85',
    color: 'blue',
    badge: 'ارسال رایگان',
    badgeTone: 'green',
  },
]

const categories = [
  { title: 'همه محصولات', emoji: '✨', filter: 'همه' },
  { title: 'دیجیتال', emoji: '🎧', filter: 'دیجیتال' },
  { title: 'خانه و زندگی', emoji: '🪴', filter: 'خانه و سبک زندگی' },
  { title: 'مد و پوشیدنی', emoji: '🕶️', filter: 'مد و پوشیدنی' },
]

const formatPrice = (price: number) =>
  `${new Intl.NumberFormat('fa-IR').format(price)} تومان`

function Storefront() {
  const [template, setTemplate] = useState<StoreTemplateId>(() => getSavedTemplate())
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('همه')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [favorites, setFavorites] = useState<number[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const syncTemplate = (event: StorageEvent) => {
      if (event.key === TEMPLATE_STORAGE_KEY) setTemplate(getSavedTemplate())
    }
    window.addEventListener('storage', syncTemplate)
    return () => window.removeEventListener('storage', syncTemplate)
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fa-IR')
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'همه' || product.category === activeCategory
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${product.name} ${product.subtitle} ${product.category}`
          .toLocaleLowerCase('fa-IR')
          .includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  const cartItems = products.filter((product) => cart[product.id])
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const cartTotal = cartItems.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0,
  )

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }

  const addToCart = (product: Product) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] ?? 0) + 1,
    }))
    showToast(`${product.name} به سبد اضافه شد`)
  }

  const changeQuantity = (productId: number, amount: number) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + amount
      if (nextQuantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: nextQuantity }
    })
  }

  const toggleFavorite = (productId: number) => {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const getSearchUrl = (productName: string, site: 'digikala' | 'torob') => {
    const encodedName = encodeURIComponent(productName)
    return site === 'digikala'
      ? `https://www.digikala.com/search/?q=${encodedName}`
      : `https://torob.com/search/?query=${encodedName}`
  }

  return (
    <div className="site-shell" data-template={template}>
      <div className="announcement">
        <Sparkles size={15} />
        <span>برای خرید بهتر، انتخاب رو به ناوا بسپار</span>
        <span className="announcement-divider">|</span>
        <span>ارسال رایگان برای خریدهای بالای ۳ میلیون تومان</span>
      </div>

      <header className="site-header">
        <div className="header-main page-width">
          <button
            className="icon-button mobile-menu-button"
            aria-label="باز کردن منو"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <Menu size={21} />
          </button>

          <a className="brand" href="#" aria-label="ناوا، صفحه اصلی">
            <span className="brand-mark">
              <Zap size={23} fill="currentColor" />
            </span>
            <span className="brand-name">ناوا</span>
            <span className="brand-caption">خرید باهوشانه</span>
          </a>

          <label className="search-box">
            <Search size={19} />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                document
                  .getElementById('products')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              placeholder="دنبال چی می‌گردی؟"
              aria-label="جست‌وجوی محصولات"
            />
            <kbd>⌘ K</kbd>
          </label>

          <div className="header-actions">
            <button
              className="header-action favorite-action"
              onClick={() =>
                showToast(
                  favorites.length
                    ? `${new Intl.NumberFormat('fa-IR').format(favorites.length)} محصول در علاقه‌مندی‌ها`
                    : 'هنوز محصولی به علاقه‌مندی‌ها اضافه نکردی',
                )
              }
            >
              <Heart size={20} />
              <span>علاقه‌مندی</span>
              {favorites.length > 0 && <b>{favorites.length}</b>}
            </button>
            <button
              className="cart-button"
              onClick={() => setCartOpen(true)}
              aria-label="نمایش سبد خرید"
            >
              <ShoppingBag size={19} />
              <span>سبد خرید</span>
              <b>{new Intl.NumberFormat('fa-IR').format(cartCount)}</b>
            </button>
          </div>
        </div>

        <nav className={`category-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div className="page-width nav-inner">
            <a href="#products" onClick={() => setActiveCategory('همه')}>
              صفحه اصلی
            </a>
            <a
              href="#products"
              onClick={() => setActiveCategory('دیجیتال')}
            >
              دیجیتال
            </a>
            <a
              href="#products"
              onClick={() => setActiveCategory('خانه و سبک زندگی')}
            >
              خانه و سبک زندگی
            </a>
            <a
              href="#products"
              onClick={() => setActiveCategory('مد و پوشیدنی')}
            >
              مد و پوشیدنی
            </a>
            <a href="#deals" className="nav-deal">
              پیشنهادهای ویژه <span>جدید</span>
            </a>
            <a href="#about">درباره ناوا</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              انتخاب‌هایی که به دلت می‌شینن
            </div>
            <h1>
              خرید خوب،
              <br />
              <span>حس خوب</span> می‌سازه.
            </h1>
            <p>
              از بین کلی محصول، اونایی رو پیدا کن که واقعاً به کارت میان؛
              هوشمندانه انتخاب کن، با خیال راحت بخر.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#products">
                شروع خرید <ArrowLeft size={17} />
              </a>
              <a className="text-button" href="#deals">
                پیشنهادهای امروز <ArrowUpLeft size={17} />
              </a>
            </div>
            <div className="hero-social-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>م</span>
                <span>ن</span>
                <span>س</span>
                <span>+</span>
              </div>
              <div>
                <div className="proof-stars">
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                </div>
                <small>همراه انتخاب‌های هوشمندانه</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1100&q=90"
              alt="هدفون بی‌سیم روی پس‌زمینه رنگی"
            />
            <div className="hero-image-tint" />
            <div className="hero-float-card product-float">
              <span className="float-icon"><Headphones size={17} /></span>
              <div>
                <strong>انتخاب محبوب هفته</strong>
                <small>هدفون‌های بی‌سیم</small>
              </div>
              <span className="float-arrow"><ArrowUpLeft size={15} /></span>
            </div>
            <div className="hero-float-card discount-float">
              <span className="discount-number">٪۲۰</span>
              <div>
                <strong>یه فرصت خوب</strong>
                <small>برای انتخاب بهتر</small>
              </div>
            </div>
            <div className="hero-caption">
              <span>01</span>
              <span className="caption-line" />
              <span>تازه‌های ناوا</span>
            </div>
          </div>

          <span className="hero-decoration deco-sparkle">✳</span>
          <span className="hero-decoration deco-circle" />
        </section>

        <section className="benefits page-width" aria-label="مزایای خرید">
          <div className="benefit-item">
            <span className="benefit-icon benefit-purple"><Truck size={20} /></span>
            <div><strong>ارسال مطمئن</strong><small>تا دم در خونه‌ات</small></div>
          </div>
          <span className="benefit-separator" />
          <div className="benefit-item">
            <span className="benefit-icon benefit-green"><ShieldCheck size={20} /></span>
            <div><strong>خرید با خیال راحت</strong><small>انتخاب شفاف و آگاهانه</small></div>
          </div>
          <span className="benefit-separator" />
          <div className="benefit-item">
            <span className="benefit-icon benefit-orange"><Headphones size={20} /></span>
            <div><strong>کنارت هستیم</strong><small>پشتیبانی همیشه همراه</small></div>
          </div>
          <span className="benefit-separator" />
          <div className="benefit-item">
            <span className="benefit-icon benefit-blue"><Check size={20} /></span>
            <div><strong>انتخاب هوشمند</strong><small>پیشنهادهای دست‌چین</small></div>
          </div>
        </section>

        <section className="categories-section page-width">
          <div className="section-heading">
            <div>
              <span className="section-kicker">دسته‌بندی‌های محبوب</span>
              <h2>از کجا شروع کنیم؟</h2>
            </div>
            <a className="subtle-link" href="#products">همه دسته‌ها <ArrowLeft size={15} /></a>
          </div>
          <div className="category-cards">
            {categories.map((category, index) => (
              <button
                className={`category-card category-card-${index} ${activeCategory === category.filter ? 'selected' : ''}`}
                key={category.filter}
                onClick={() => {
                  setActiveCategory(category.filter)
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span className="category-emoji">{category.emoji}</span>
                <span className="category-title">{category.title}</span>
                <span className="category-arrow"><ArrowUpLeft size={16} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="deal-banner page-width" id="deals">
          <div className="deal-content">
            <span className="deal-kicker"><Sparkles size={14} /> انتخاب‌های محدود، حال خوب نامحدود</span>
            <h2>یه چیز خوب، <span>با قیمت بهتر.</span></h2>
            <p>پیشنهادهای این هفته رو از دست نده؛ شاید همون چیزی باشه که دنبالش بودی.</p>
            <a href="#products" className="deal-button">دیدن پیشنهادها <ArrowLeft size={16} /></a>
          </div>
          <div className="deal-art">
            <div className="deal-circle" />
            <img
              src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=85"
              alt="هدفون بی‌سیم"
            />
            <span className="deal-sticker">تا<br /><b>۲۰٪</b><br />تخفیف</span>
            <span className="deal-star">✳</span>
          </div>
        </section>

        <section className="products-section page-width" id="products">
          <div className="section-heading products-heading">
            <div>
              <span className="section-kicker">دست‌چین شده برای تو</span>
              <h2>پیشنهادهای ناوا <span className="heading-sparkle">✳</span></h2>
            </div>
            <div className="product-controls">
              <label className="sort-select">
                <span>مرتب‌سازی:</span>
                <select aria-label="مرتب‌سازی محصولات">
                  <option>محبوب‌ترین</option>
                  <option>ارزان‌ترین</option>
                  <option>گران‌ترین</option>
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
          </div>

          <div className="filter-row">
            {['همه', 'دیجیتال', 'خانه و سبک زندگی', 'مد و پوشیدنی'].map((filter) => (
              <button
                className={`filter-chip ${activeCategory === filter ? 'active' : ''}`}
                key={filter}
                onClick={() => setActiveCategory(filter)}
              >
                {filter === 'همه' ? 'همه محصولات' : filter}
              </button>
            ))}
            <span className="results-count">
              {new Intl.NumberFormat('fa-IR').format(filteredProducts.length)} محصول
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const discount = Math.round(
                  ((product.previousPrice - product.price) / product.previousPrice) * 100,
                )
                const isFavorite = favorites.includes(product.id)
                return (
                  <article className="product-card" key={product.id}>
                    <div className={`product-image-wrap ${product.color}`}>
                      <img src={product.image} alt={product.name} loading="lazy" />
                      {product.badge && (
                        <span className={`product-badge ${product.badgeTone ?? ''}`}>
                          {product.badge}
                        </span>
                      )}
                      <span className="discount-badge">{new Intl.NumberFormat('fa-IR').format(discount)}٪</span>
                      <button
                        className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
                        aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                        onClick={() => toggleFavorite(product.id)}
                      >
                        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="product-info">
                      <div className="product-category">{product.category}</div>
                      <h3>{product.name}</h3>
                      <p className="product-subtitle">{product.subtitle}</p>
                      <div className="rating-line">
                        <span className="rating"><Star size={13} fill="currentColor" /> {product.rating}</span>
                        <span className="review-count">({new Intl.NumberFormat('fa-IR').format(product.reviews)} نظر)</span>
                      </div>
                      <div className="price-line">
                        <span className="old-price">{new Intl.NumberFormat('fa-IR').format(product.previousPrice)}</span>
                        <span className="price">{new Intl.NumberFormat('fa-IR').format(product.price)} <small>تومان</small></span>
                      </div>
                      <div className="product-actions">
                        <button className="add-cart-button" onClick={() => addToCart(product)}>
                          <ShoppingBag size={16} /> افزودن به سبد
                        </button>
                        <div className="external-links" aria-label={`جستجوی ${product.name} در فروشگاه‌ها`}>
                          <a
                            href={getSearchUrl(product.name, 'digikala')}
                            target="_blank"
                            rel="noreferrer"
                            title="جست‌وجو در دیجی‌کالا"
                          >
                            دیجی‌کالا
                          </a>
                          <a
                            href={getSearchUrl(product.name, 'torob')}
                            target="_blank"
                            rel="noreferrer"
                            title="جست‌وجو در ترب"
                          >
                            ترب
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="empty-search">
              <Search size={30} />
              <strong>چیزی پیدا نکردیم!</strong>
              <span>عبارت جست‌وجو یا دسته‌بندی رو تغییر بده.</span>
              <button onClick={() => { setQuery(''); setActiveCategory('همه') }}>نمایش همه محصولات</button>
            </div>
          )}
          <p className="demo-notice">
            <Sparkles size={14} />
            قیمت‌ها و کالاهای این نسخه نمایشی هستند؛ برای قیمت قطعی، لینک جست‌وجو در دیجی‌کالا یا ترب را ببین.
          </p>
        </section>

        <section className="newsletter page-width" id="about">
          <div className="newsletter-icon"><Sparkles size={23} /></div>
          <div className="newsletter-copy">
            <h2>چیزهای خوب رو زودتر ببین!</h2>
            <p>برای خبرهای تازه و پیشنهادهای خوش‌قیمت، عضو خبرنامه ناوا شو.</p>
          </div>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault()
              showToast('به‌زودی خبرهای خوب رو برات می‌فرستیم!')
            }}
          >
            <input type="email" placeholder="ایمیل‌ات رو وارد کن" aria-label="ایمیل" required />
            <button type="submit">عضویت <ArrowLeft size={15} /></button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <a className="brand" href="#">
              <span className="brand-mark"><Zap size={23} fill="currentColor" /></span>
              <span className="brand-name">ناوا</span>
            </a>
            <p>برای انتخاب‌های بهتر، خریدهای آسون‌تر و حال خوب‌تر کنار همیم.</p>
          </div>
          <div className="footer-column">
            <strong>دسترسی سریع</strong>
            <a href="#products">فروشگاه</a>
            <a href="#deals">پیشنهادهای ویژه</a>
            <a href="#about">درباره ما</a>
            <a href="/admin">ورود مدیریت</a>
          </div>
          <div className="footer-column">
            <strong>راهنمای خرید</strong>
            <a href="#about">روش‌های ارسال</a>
            <a href="#about">پرسش‌های متداول</a>
            <a href="#about">قوانین و مقررات</a>
          </div>
          <div className="footer-contact">
            <span className="section-kicker">پشتیبانی ناوا</span>
            <strong>هر روز، کنار تو</strong>
            <a href="mailto:hello@nava.shop">hello@nava.shop</a>
          </div>
        </div>
        <div className="footer-bottom page-width">
          <span>© ۱۴۰۳ ناوا. همه حقوق محفوظ است.</span>
          <span>با عشق برای انتخاب‌های بهتر <Heart size={13} fill="currentColor" /></span>
        </div>
      </footer>

      {cartOpen && (
        <div className="drawer-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false)
        }}>
          <aside className="cart-drawer" aria-label="سبد خرید">
            <div className="drawer-heading">
              <div><h2>سبد خرید</h2><span>{new Intl.NumberFormat('fa-IR').format(cartCount)} محصول</span></div>
              <button className="icon-button" onClick={() => setCartOpen(false)} aria-label="بستن سبد"><X size={20} /></button>
            </div>
            {cartItems.length ? (
              <>
                <div className="drawer-items">
                  {cartItems.map((product) => (
                    <div className="drawer-item" key={product.id}>
                      <img src={product.image} alt="" />
                      <div className="drawer-item-info">
                        <strong>{product.name}</strong>
                        <span>{formatPrice(product.price)}</span>
                        <div className="quantity-control">
                          <button aria-label="افزایش تعداد" onClick={() => changeQuantity(product.id, 1)}><Plus size={14} /></button>
                          <span>{new Intl.NumberFormat('fa-IR').format(cart[product.id])}</span>
                          <button aria-label="کاهش تعداد" onClick={() => changeQuantity(product.id, -1)}><Minus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="drawer-total">
                  <div><span>جمع سبد خرید</span><strong>{formatPrice(cartTotal)}</strong></div>
                  <small>هزینه ارسال در مرحله بعد محاسبه می‌شود.</small>
                  <button onClick={() => showToast('اتصال درگاه پرداخت در نسخه بعدی فعال می‌شود.')}>ادامه و پرداخت <ArrowLeft size={17} /></button>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span><ShoppingBag size={29} /></span>
                <strong>سبدت هنوز خالیه</strong>
                <small>یه انتخاب خوب منتظرته!</small>
                <button onClick={() => setCartOpen(false)}>دیدن محصولات</button>
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && <div className="toast"><Check size={16} /> {toast}</div>}
    </div>
  )
}

function App() {
  return window.location.pathname.startsWith('/admin') ? <AdminPanel /> : <Storefront />
}

export default App
