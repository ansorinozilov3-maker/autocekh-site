import { Phone } from 'lucide-react';

const heroImg =
  'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-ink-950">
      <img
        src={heroImg}
        alt="Мастер автосервиса Автоцех проверяет двигатель автомобиля"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-6">
          <a href="#" className="flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.9 13.6a.62.62 0 0 1-.85.23l-2.35-1.42a1.55 1.55 0 0 1-.74-1.32V7.1a.62.62 0 1 1 1.24 0v5.87l2.35 1.42a.62.62 0 0 1 .35 1.2Z" />
              </svg>
            </span>
            Автоцех
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-ink-200 md:flex">
            <a href="#services" className="transition-colors hover:text-white">Услуги</a>
            <a href="#brands" className="transition-colors hover:text-white">Марки авто</a>
            <a href="#contacts" className="transition-colors hover:text-white">Контакты</a>
          </div>
          <a
            href="tel:+79538986999"
            className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">+7 (953) 898-69-99</span>
            <span className="sm:hidden">Позвонить</span>
          </a>
        </nav>
        <div className="flex flex-1 flex-col justify-center pb-20 pt-10">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-accent-500">
            Автосервис в Ново-Савиновском районе Казани
          </p>
          <h1
            className="animate-fade-up mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"
            style={{ animationDelay: '0.1s' }}
          >
            Автоцех — качественное обслуживание автомобилей многих марок
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-ink-200"
            style={{ animationDelay: '0.2s' }}
          >
            Автомобили — наше хобби, и мы прикладываем все усилия, чтобы ваша машина ездила долго и
            надёжно. Диагностика, замена масла, выхлопная система, чип-тюнинг.
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '0.3s' }}>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-7 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-primary-600/30 transition-all hover:bg-primary-500"
            >
              Наши услуги
            </a>
            <a
              href="tel:+79538986999"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-display text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/20"
            >
              Позвонить мастеру
              <Phone className="h-4 w-4" />
            </a>
          </div>
          <div
            className="animate-fade-up mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-8 text-sm font-medium text-ink-200"
            style={{ animationDelay: '0.4s' }}
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Скидка 10% всем участникам
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Обслуживаем 35+ марок автомобилей
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

