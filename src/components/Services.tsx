import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Замена масла',
    price: '500 ₽',
    text: 'Плановое ТО со скидкой для автовладельцев из Казани: моторное и трансмиссионное масло, все фильтры.',
  },
  {
    title: 'Замена катализатора',
    price: 'бесплатно',
    text: 'Бесплатная замена катализатора по акции — актуальное предложение для вашего автомобиля.',
  },
  {
    title: 'Чип-тюнинг',
    price: 'от 2 000 ₽',
    text: 'Профессиональный чип-тюнинг, перепрошивка на Евро-2 с бессрочной гарантией. Свой штат калибровщиков.',
  },
  {
    title: 'Диагностика',
    price: 'от 600 ₽',
    text: 'Компьютерная диагностика автомобиля (OBD) — проверка электронных систем и поиск неисправностей.',
  },
  {
    title: 'Выхлопная система',
    price: 'по расчёту',
    text: 'Замена гофры глушителя, ремонт и обслуживание выхлопной системы. Гофра защищает систему от вибрации — затягивать с её заменой нельзя.',
  },
  {
    title: 'Тормозная система',
    price: 'по расчёту',
    text: 'Обслуживание и смазка тормозных механизмов профессиональными составами — не «Литолом» и не «графиткой».',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ink-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600">Товары и услуги</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            Что мы делаем
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            Ремонт и обслуживание автомобилей Kia, Hyundai, Toyota, VW, Lada и других марок. Цены — из
            действующего прайса сервиса.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/5"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-ink-950">{s.title}</h3>
                <span className="shrink-0 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
                  {s.price}
                </span>
              </div>
              <p className="mt-3 flex-1 leading-relaxed text-ink-600">{s.text}</p>
              <a
                href="#contacts"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-800"
              >
                Записаться
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

