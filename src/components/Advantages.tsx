import { Car, Handshake, Heart, Percent, ShieldCheck, Wrench } from 'lucide-react';

const brands = [
  'Kia', 'Hyundai', 'Toyota', 'Honda', 'Nissan', 'Mazda', 'Mitsubishi', 'Subaru', 'Suzuki',
  'Lexus', 'Infiniti', 'Renault', 'Volkswagen', 'Skoda', 'Opel', 'Peugeot', 'Citroen', 'Fiat',
  'Lada (Largus, Vesta, X-Ray)', 'Ford', 'Volvo', 'Chery', 'Geely', 'Haval', 'Great Wall',
  'Daewoo', 'SsangYong', 'Genesis', 'Seat', 'Datsun',
];

const advantages = [
  {
    icon: Heart,
    title: 'Автомобили — наше хобби',
    text: 'Так звучит главный принцип сервиса: мы любим то, что делаем, и прикладываем все усилия для результата.',
  },
  {
    icon: Percent,
    title: 'Скидка 10% участникам',
    text: 'Всем участникам нашей группы ВКонтакте — скидка 10%.',
  },
  {
    icon: Car,
    title: '35+ марок автомобилей',
    text: 'От корейских и японских до европейских и китайских: обслуживаем Kia, Toyota, VW, Lada и многие другие.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия на чип-тюнинг',
    text: 'На перепрошивку ЭБУ даём бессрочную гарантию — прошивкой занимаются штатные калибровщики.',
  },
  {
    icon: Wrench,
    title: 'Акции на услуги',
    text: 'Например, замена катализатора — бесплатно по действующей акции сервиса.',
  },
  {
    icon: Handshake,
    title: 'Честная консультация',
    text: 'Мастер объяснит, что именно нужно машине, а что подождёт — без навязанных работ.',
  },
];

export default function Advantages() {
  return (
    <section id="brands" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600">О нас</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            Почему выбирают «Автоцех»
          </h2>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-ink-100 bg-ink-50/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-lg hover:shadow-primary-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white transition-colors group-hover:bg-primary-700">
                <Icon className="h-6 w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-950">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-extrabold text-ink-950">Обслуживаем такие марки</h3>
          <p className="mt-2 text-ink-600">
            И это не весь список — если вашей марки нет, позвоните, скорее всего, мы её обслуживаем.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {brands.map((b) => (
              <span
                key={b}
                className="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-sm font-medium text-ink-800 transition-colors hover:border-primary-300 hover:text-primary-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

