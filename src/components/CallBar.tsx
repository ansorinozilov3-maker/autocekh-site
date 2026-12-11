import { Phone } from 'lucide-react';

export default function CallBar() {
  return (
    <section className="bg-gradient-to-r from-primary-700 to-primary-600 py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Всем участникам — скидка 10%
          </h2>
          <p className="mt-2 max-w-xl text-primary-100">
            Позвоните или напишите мастеру — подскажет, срочный ли это ремонт, назовёт стоимость и
            запишет на удобное время.
          </p>
        </div>
        <a
          href="tel:+79538986999"
          className="relative inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 font-display text-base font-bold text-primary-800 shadow-xl transition-transform hover:scale-[1.03]"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary-600" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary-600" />
          </span>
          <Phone className="h-5 w-5" />
          +7 (953) 898-69-99
        </a>
      </div>
    </section>
  );
}

