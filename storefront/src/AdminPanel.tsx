import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  ArrowDownLeft,
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Download,
  ExternalLink,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  PackageSearch,
  Palette,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react'
import {
  getSavedTemplate,
  storeTemplates,
  TEMPLATE_STORAGE_KEY,
  type StoreTemplateId,
} from './templates'
import './admin.css'

type AdminSection = 'overview' | 'templates' | 'products' | 'orders' | 'settings'

const navigation: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'داشبورد', icon: LayoutDashboard },
  { id: 'templates', label: 'قالب‌های فروشگاه', icon: Palette },
  { id: 'products', label: 'محصولات', icon: PackageSearch },
  { id: 'orders', label: 'سفارش‌ها', icon: ShoppingBag },
  { id: 'settings', label: 'تنظیمات', icon: Settings },
]

const sales = [34, 49, 42, 63, 54, 74, 58, 81, 66, 94, 72, 87]

function readSection(): AdminSection {
  const section = new URLSearchParams(window.location.search).get('section')
  return navigation.some((item) => item.id === section)
    ? (section as AdminSection)
    : 'overview'
}

function AdminPanel() {
  const [section, setSection] = useState<AdminSection>(readSection)
  const [activeTemplate, setActiveTemplate] = useState<StoreTemplateId>(getSavedTemplate)
  const [notice, setNotice] = useState('')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [productSearch, setProductSearch] = useState('')

  useEffect(() => {
    const handlePopState = () => setSection(readSection())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextSection: AdminSection) => {
    setSection(nextSection)
    window.history.pushState(null, '', nextSection === 'overview' ? '/admin' : `/admin?section=${nextSection}`)
    setMobileSidebarOpen(false)
  }

  const saveTemplate = (id: StoreTemplateId) => {
    window.localStorage.setItem(TEMPLATE_STORAGE_KEY, id)
    setActiveTemplate(id)
    setNotice('قالب فروشگاه با موفقیت به‌روزرسانی شد.')
    window.setTimeout(() => setNotice(''), 2600)
  }

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLocaleLowerCase('fa-IR')
    return sampleProducts.filter((product) => product.name.toLocaleLowerCase('fa-IR').includes(query))
  }, [productSearch])

  return (
    <div className="admin-shell" dir="rtl">
      {mobileSidebarOpen && (
        <button className="admin-mobile-backdrop" onClick={() => setMobileSidebarOpen(false)} aria-label="بستن منو" />
      )}
      <aside className={`admin-sidebar ${mobileSidebarOpen ? 'sidebar-open' : ''}`}>
        <a className="admin-brand" href="/admin">
          <span className="admin-brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span><strong>ناوا</strong><small>مدیریت فروشگاه</small></span>
        </a>
        <div className="sidebar-label">مدیریت فروشگاه</div>
        <nav className="admin-navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={section === id ? 'active' : ''} onClick={() => navigate(id)}>
              <Icon size={18} />
              <span>{label}</span>
              {id === 'orders' && <b>۴</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-help">
          <div className="help-orbit"><Zap size={17} fill="currentColor" /></div>
          <strong>کمکی لازم داری؟</strong>
          <span>راهنمای مدیریت فروشگاه</span>
          <a href="mailto:hello@nava.shop">ارتباط با پشتیبانی <ArrowLeft size={13} /></a>
        </div>
        <div className="admin-user">
          <div className="user-avatar">م</div>
          <div className="user-details"><strong>مدیر فروشگاه</strong><small>مدیر کل</small></div>
          <MoreHorizontal size={19} />
        </div>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <button className="admin-mobile-menu" onClick={() => setMobileSidebarOpen(true)} aria-label="باز کردن منو"><Menu size={20} /></button>
          <div className="admin-breadcrumb">
            <span>ناوا</span><ArrowDownLeft size={13} /><strong>{navigation.find((item) => item.id === section)?.label}</strong>
          </div>
          <div className="admin-top-actions">
            <a className="view-store-link" href="/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> مشاهده فروشگاه</a>
            <button className="admin-icon-button notification-button" aria-label="اعلان‌ها"><Bell size={18} /><i /></button>
            <button className="admin-top-avatar" aria-label="حساب مدیر">م</button>
          </div>
        </header>

        <main className="admin-content">
          {section === 'overview' && <OverviewSection onNavigate={navigate} activeTemplate={activeTemplate} />}
          {section === 'templates' && (
            <TemplatesSection activeTemplate={activeTemplate} onSelect={saveTemplate} />
          )}
          {section === 'products' && (
            <ProductsSection query={productSearch} onQueryChange={setProductSearch} products={filteredProducts} />
          )}
          {section === 'orders' && <OrdersSection />}
          {section === 'settings' && <SettingsSection />}
        </main>
      </div>

      {notice && <div className="admin-toast"><Check size={16} />{notice}</div>}
    </div>
  )
}

const sampleProducts = [
  { name: 'هدفون بی‌سیم سونی', sku: 'NV-1024', category: 'دیجیتال', price: '۱۲,۸۹۰,۰۰۰', stock: 24, status: 'موجود' },
  { name: 'ساعت هوشمند سامسونگ', sku: 'NV-1025', category: 'دیجیتال', price: '۸,۴۶۰,۰۰۰', stock: 12, status: 'موجود' },
  { name: 'اسپیکر بلوتوثی جی‌بی‌ال', sku: 'NV-1026', category: 'دیجیتال', price: '۵,۷۲۰,۰۰۰', stock: 0, status: 'ناموجود' },
  { name: 'چراغ رومیزی مینیمال', sku: 'NV-1027', category: 'خانه و زندگی', price: '۲,۱۴۰,۰۰۰', stock: 8, status: 'موجود' },
]

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="admin-page-heading">
      <div><span className="admin-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
      {action}
    </div>
  )
}

function OverviewSection({ onNavigate, activeTemplate }: { onNavigate: (section: AdminSection) => void; activeTemplate: StoreTemplateId }) {
  const active = storeTemplates.find((template) => template.id === activeTemplate) ?? storeTemplates[0]
  return (
    <>
      <PageHeading
        eyebrow="نمای کلی فروشگاه"
        title="سلام، مدیر عزیز 👋"
        description="این خلاصه‌ی وضعیت فروشگاهت در یک نگاهه."
        action={<button className="admin-secondary-button"><CalendarDays size={15} /> ۳۰ روز گذشته <ChevronDown size={14} /></button>}
      />
      <div className="admin-stat-grid">
        <StatCard label="فروش کل" value="۲۴,۸۵۰,۰۰۰" unit="تومان" change="+۱۲.۸٪" icon={CircleDollarSign} tone="violet" />
        <StatCard label="سفارش‌های جدید" value="۱۲۸" unit="سفارش" change="+۸.۲٪" icon={ShoppingBag} tone="green" />
        <StatCard label="بازدید فروشگاه" value="۳,۴۸۲" unit="بازدید" change="+۱۸.۴٪" icon={Users} tone="orange" />
        <StatCard label="محصولات فعال" value="۸۶" unit="محصول" change="+۴ مورد" icon={Package} tone="blue" />
      </div>
      <div className="admin-main-grid">
        <section className="admin-panel-card sales-panel">
          <div className="panel-title-row"><div><h2>گزارش فروش</h2><p>روند فروش در ۱۲ روز اخیر</p></div><button className="quiet-button"><Download size={15} /> دریافت گزارش</button></div>
          <div className="chart-summary"><strong>۲۴,۸۵۰,۰۰۰ <small>تومان</small></strong><span><TrendingUp size={14} /> ۱۲.۸٪ رشد</span></div>
          <div className="chart-area" aria-label="نمودار نمایشی فروش">
            <div className="chart-y-labels"><span>۱۰م</span><span>۷.۵م</span><span>۵م</span><span>۲.۵م</span><span>۰</span></div>
            <div className="chart-bars">{sales.map((height, index) => <div key={index} className="chart-bar-wrap"><span className={index === 9 ? 'chart-bar highlighted' : 'chart-bar'} style={{ height: `${height}%` }} /></div>)}</div>
          </div>
          <div className="chart-x-labels"><span>۱ آبان</span><span>۵ آبان</span><span>۱۰ آبان</span><span>۱۵ آبان</span><span>۲۰ آبان</span><span>۲۶ آبان</span></div>
        </section>
        <section className="admin-panel-card template-status-card">
          <div className="panel-title-row"><div><h2>قالب فروشگاه</h2><p>ظاهر فعلی ویترین مشتری‌ها</p></div><button className="icon-quiet" onClick={() => onNavigate('templates')} aria-label="مدیریت قالب‌ها"><MoreHorizontal size={19} /></button></div>
          <div className={`mini-store-preview preview-${active.id}`}>
            <div className="mini-preview-top"><i /><i /><i /><span>{active.name}</span></div>
            <div className="mini-preview-hero"><span /><i /><b /></div>
            <div className="mini-preview-products"><i /><i /><i /></div>
          </div>
          <div className="current-template-info"><div><strong>{active.name}</strong><span>{active.mood}</span></div><span className="status-live"><i /> فعال</span></div>
          <button className="outline-wide-button" onClick={() => onNavigate('templates')}>مدیریت و تغییر قالب <ArrowLeft size={15} /></button>
        </section>
      </div>
      <section className="admin-panel-card recent-panel">
        <div className="panel-title-row"><div><h2>آخرین سفارش‌ها</h2><p>سفارش‌های تازه ثبت‌شده</p></div><button className="text-action" onClick={() => onNavigate('orders')}>همه سفارش‌ها <ArrowLeft size={14} /></button></div>
        <OrdersTable compact />
      </section>
    </>
  )
}

function StatCard({ label, value, unit, change, icon: Icon, tone }: { label: string; value: string; unit: string; change: string; icon: typeof Package; tone: string }) {
  return (
    <article className="admin-stat-card"><div className="stat-top"><span>{label}</span><i className={`stat-icon ${tone}`}><Icon size={18} /></i></div><strong>{value}<small>{unit}</small></strong><div className="stat-bottom"><span className="stat-change"><TrendingUp size={12} /> {change}</span><span>نسبت به ماه قبل</span></div></article>
  )
}

function TemplatesSection({ activeTemplate, onSelect }: { activeTemplate: StoreTemplateId; onSelect: (id: StoreTemplateId) => void }) {
  const [previewId, setPreviewId] = useState<StoreTemplateId | null>(null)
  return (
    <>
      <PageHeading
        eyebrow="شخصی‌سازی ویترین"
        title="قالب‌های فروشگاه"
        description="ظاهر فروشگاه مشتری‌ها را با یک قالب آماده تغییر بده؛ انتخاب و پیش‌نمایش، همین‌جا در پنل مدیریت انجام می‌شود."
        action={<a className="admin-secondary-button" href="/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> مشاهده فروشگاه</a>}
      />
      <div className="template-feature-banner">
        <span className="feature-banner-icon"><Palette size={20} /></span>
        <div><strong>ویترین فروشگاهت را بساز</strong><p>قالب‌ها واکنش‌گرا هستند و در موبایل و دسکتاپ به‌خوبی نمایش داده می‌شوند.</p></div>
        <span className="responsive-label"><Check size={14} /> واکنش‌گرا</span>
      </div>
      <div className="template-toolbar"><div><strong>قالب‌های آماده</strong><span>۴ طرح برای شروع</span></div><button className="admin-primary-button" onClick={() => setPreviewId(activeTemplate)}><EyeIcon /> پیش‌نمایش قالب فعال</button></div>
      <div className="template-grid">
        {storeTemplates.map((template) => {
          const isActive = template.id === activeTemplate
          return (
            <article className={`template-card ${isActive ? 'is-active' : ''}`} key={template.id}>
              <button className={`template-preview preview-${template.id}`} onClick={() => setPreviewId(template.id)} aria-label={`پیش‌نمایش قالب ${template.name}`}>
                <div className="template-window-bar"><i /><i /><i /><span>فروشگاه ناوا</span></div>
                <div className="template-window-hero"><span /><i /><b /></div>
                <div className="template-window-cards"><span /><span /><span /></div>
                <span className="preview-overlay"><Search size={16} /> مشاهده پیش‌نمایش</span>
              </button>
              <div className="template-card-body">
                <div className="template-title-line"><h3>{template.name}</h3>{isActive && <span className="active-template-badge"><Check size={12} /> قالب فعال</span>}</div>
                <p>{template.description}</p>
                <div className="template-meta"><span>{template.mood}</span><span className="meta-divider" /><span>{template.layout}</span></div>
                <div className="template-card-footer">
                  <div className="swatch-list">{template.swatches.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</div>
                  {isActive ? <button className="template-active-button" disabled><Check size={14} /> فعال است</button> : <button className="template-apply-button" onClick={() => onSelect(template.id)}>انتخاب قالب</button>}
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="admin-info-note"><i>i</i><span>قالب انتخاب‌شده در همین مرورگر ذخیره می‌شود. برای انتشار عمومی و همگام‌سازی بین دستگاه‌ها، تنظیمات باید به API و پایگاه داده متصل شود.</span></div>
      {previewId && <TemplatePreviewModal templateId={previewId} onClose={() => setPreviewId(null)} onSelect={onSelect} activeTemplate={activeTemplate} />}
    </>
  )
}

function EyeIcon() {
  return <Search size={15} />
}

function TemplatePreviewModal({ templateId, onClose, onSelect, activeTemplate }: { templateId: StoreTemplateId; onClose: () => void; onSelect: (id: StoreTemplateId) => void; activeTemplate: StoreTemplateId }) {
  const template = storeTemplates.find((item) => item.id === templateId) ?? storeTemplates[0]
  return (
    <div className="preview-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className={`preview-modal theme-${template.id}`} role="dialog" aria-modal="true" aria-label={`پیش‌نمایش ${template.name}`}>
        <header><div><span>پیش‌نمایش قالب</span><strong>{template.name}</strong></div><button className="admin-icon-button" onClick={onClose} aria-label="بستن"><X size={19} /></button></header>
        <div className="preview-modal-store">
          <div className="modal-store-nav"><strong>ناوا</strong><span>صفحه اصلی</span><span>محصولات</span><span>دسته‌بندی‌ها</span><button>سبد خرید</button></div>
          <div className="modal-store-hero"><div><small>انتخاب‌های تازه</small><strong>خرید خوب،<br />حس خوب می‌سازه.</strong><button>دیدن محصولات</button></div><div className="modal-store-image" /></div>
          <div className="modal-store-products"><span /><span /><span /><span /></div>
        </div>
        <footer><span>این پیش‌نمایش، چیدمان کلی قالب را نشان می‌دهد.</span>{activeTemplate === template.id ? <button disabled><Check size={14} /> قالب فعال</button> : <button onClick={() => { onSelect(template.id); onClose() }}>انتخاب این قالب</button>}</footer>
      </section>
    </div>
  )
}

function ProductsSection({ query, onQueryChange, products }: { query: string; onQueryChange: (value: string) => void; products: typeof sampleProducts }) {
  return (
    <>
      <PageHeading eyebrow="کاتالوگ فروشگاه" title="محصولات" description="محصولات نمایشی فروشگاهت را مدیریت و بررسی کن." action={<button className="admin-primary-button"><Plus size={16} /> افزودن محصول</button>} />
      <div className="admin-panel-card table-panel">
        <div className="table-toolbar"><label className="admin-search"><Search size={16} /><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="جست‌وجوی محصول..." /></label><button className="admin-secondary-button"><Download size={15} /> خروجی گرفتن</button></div>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>نام محصول</th><th>شناسه</th><th>دسته‌بندی</th><th>قیمت</th><th>موجودی</th><th>وضعیت</th><th /></tr></thead><tbody>{products.map((product) => <tr key={product.sku}><td><div className="product-name-cell"><span className="table-product-thumb"><Package size={16} /></span><strong>{product.name}</strong></div></td><td>{product.sku}</td><td>{product.category}</td><td>{product.price} تومان</td><td>{product.stock.toLocaleString('fa-IR')} عدد</td><td><span className={`table-status ${product.status === 'موجود' ? 'in-stock' : 'out-stock'}`}><i />{product.status}</span></td><td><button className="icon-quiet" aria-label="گزینه‌ها"><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table>{products.length === 0 && <div className="admin-empty">محصولی با این نام پیدا نشد.</div>}</div>
      </div>
      <div className="admin-info-note"><i>i</i><span>این کاتالوگ داده‌ی نمونه دارد؛ افزودن و ویرایش واقعی محصولات در اتصال به API انجام می‌شود.</span></div>
    </>
  )
}

function OrdersSection() {
  return <><PageHeading eyebrow="مدیریت فروش" title="سفارش‌ها" description="وضعیت سفارش‌های فروشگاهت را یک‌جا ببین." action={<button className="admin-secondary-button"><Download size={15} /> خروجی گرفتن</button>} /><div className="admin-panel-card table-panel"><div className="table-toolbar"><div className="order-tabs"><button className="selected">همه سفارش‌ها <b>۱۲۸</b></button><button>در انتظار بررسی <b>۴</b></button><button>ارسال‌شده</button></div><button className="admin-secondary-button"><CalendarDays size={15} /> بازه زمانی <ChevronDown size={14} /></button></div><OrdersTable /></div></>
}

function OrdersTable({ compact = false }: { compact?: boolean }) {
  const orders = [
    { id: '#NV-2048', customer: 'سارا محمدی', date: 'امروز، ۱۲:۴۸', amount: '۱۲,۸۹۰,۰۰۰', status: 'در انتظار بررسی', tone: 'pending' },
    { id: '#NV-2047', customer: 'علی رضایی', date: 'امروز، ۱۱:۲۲', amount: '۸,۴۶۰,۰۰۰', status: 'در حال ارسال', tone: 'shipping' },
    { id: '#NV-2046', customer: 'نگار احمدی', date: 'دیروز، ۱۸:۰۵', amount: '۵,۷۲۰,۰۰۰', status: 'تکمیل‌شده', tone: 'complete' },
    { id: '#NV-2045', customer: 'آرمان کریمی', date: 'دیروز، ۱۵:۳۱', amount: '۲,۱۴۰,۰۰۰', status: 'تکمیل‌شده', tone: 'complete' },
  ]
  return <div className="admin-table-wrap"><table className="admin-table orders-table"><thead><tr><th>شماره سفارش</th><th>مشتری</th><th>تاریخ</th><th>مبلغ کل</th><th>وضعیت</th>{!compact && <th />}</tr></thead><tbody>{orders.slice(0, compact ? 3 : 4).map((order) => <tr key={order.id}><td><strong className="order-id">{order.id}</strong></td><td>{order.customer}</td><td>{order.date}</td><td>{order.amount} تومان</td><td><span className={`order-status ${order.tone}`}>{order.status}</span></td>{!compact && <td><button className="icon-quiet" aria-label="جزئیات سفارش"><ArrowLeft size={16} /></button></td>}</tr>)}</tbody></table></div>
}

function SettingsSection() {
  return (
    <>
      <PageHeading eyebrow="تنظیمات عمومی" title="تنظیمات فروشگاه" description="اطلاعات پایه و نحوه نمایش فروشگاه را تنظیم کن." />
      <section className="admin-panel-card settings-card">
        <div className="settings-title"><div className="settings-icon"><Settings size={19} /></div><div><h2>مشخصات فروشگاه</h2><p>این اطلاعات در بخش‌های مختلف سایت نمایش داده می‌شود.</p></div></div>
        <label>نام فروشگاه<input defaultValue="ناوا" /></label>
        <label>آدرس ایمیل پشتیبانی<input defaultValue="hello@nava.shop" dir="ltr" /></label>
        <label>واحد پول<select defaultValue="toman"><option value="toman">تومان</option><option value="rial">ریال</option></select></label>
        <div className="settings-bottom"><span>تغییرات در نسخه نمایشی ذخیره نمی‌شوند.</span><button className="admin-primary-button" disabled>ذخیره تغییرات</button></div>
      </section>
    </>
  )
}

export default AdminPanel
