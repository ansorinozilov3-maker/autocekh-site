import { Clock, MapPin, Phone } from 'lucide-react';

const mapUrl = 'https://yandex.ru/maps/org/avtotsekh/59365072363';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="font-display text-xl font-extrabold text-white">Автоцех</div>
            <p className="mt-3 text-sm leading-relaxed text-ink-400">
              Автосервис в Ново-Савиновском районе Казани. Качественное обслуживание автомобилей многих
              марок. Автомобили — наше хобби.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink-300 transition-colors hover:text-white"
              >
                Россия, Казань, Меридианная ул., 26Б
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              <a
                href="tel:+79538986999"
                className="text-sm text-ink-300 transition-colors hover:text-white"
              >
                +7 (953) 898-69-99
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              <span className="text-sm text-ink-300">
                Ежедневно
                <br />
                09:00–22:00
              </span>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Автосервис «Автоцех», Казань</span>
          <a href={mapUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
            Мы на Яндекс Картах
          </a>
        </div>
      </div>
    </footer>
  );
}

