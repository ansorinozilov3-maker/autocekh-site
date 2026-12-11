import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';

const mapUrl = 'https://yandex.ru/maps/org/avtotsekh/59365072363';

const channels = [
  { label: 'Позвонить мастеру', value: '+7 (953) 898-69-99', href: 'tel:+79538986999' },
  { label: 'Написать во ВКонтакте', value: 'vk.me/autocech16', href: 'https://vk.me/autocech16' },
  { label: 'WhatsApp', value: 'Написать в WhatsApp', href: 'https://wa.me/79538986999' },
  { label: 'Viber', value: 'Написать в Viber', href: 'viber://chat?number=%2B79538986999' },
];

export default function Contacts() {
  return (
    <section id="contacts" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600">Контакты</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            Приезжайте или напишите
          </h2>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col justify-between gap-8 lg:col-span-2">
            <div className="space-y-5">
              {channels.map(({ label, value, href }) => (
                <a key={label} href={href} className="group flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                    {href.startsWith('tel:') ? <Phone className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                  </span>
                  <span>
                    <span className="block text-sm text-ink-500">{label}</span>
                    <span className="block font-display text-lg font-bold text-ink-950 transition-colors group-hover:text-primary-700">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <span className="text-lg font-bold">24</span>
                </span>
                <span>
                  <span className="block text-sm text-ink-500">График работы</span>
                  <span className="block font-display text-lg font-bold text-ink-950">Ежедневно, 09:00–22:00</span>
                </span>
              </div>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="group flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-ink-500">Адрес</span>
                  <span className="block font-display text-lg font-bold text-ink-950 transition-colors group-hover:text-primary-700">
                    Россия, Казань, Меридианная ул., 26Б
                  </span>
                  <span className="text-sm text-ink-500">Ново-Савиновский район</span>
                </span>
              </a>
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-primary-700/30"
            >
              <Send className="h-4 w-4" />
              Открыть в Яндекс Картах
            </a>
          </div>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Открыть Автоцех на Яндекс Картах"
            className="group relative flex min-h-[360px] overflow-hidden rounded-3xl border border-ink-100 bg-ink-950 p-8 shadow-sm transition-shadow hover:shadow-xl lg:col-span-3 lg:min-h-[420px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(32deg, transparent 47%, rgba(255,255,255,.35) 48%, rgba(255,255,255,.35) 49%, transparent 50%), linear-gradient(118deg, transparent 44%, rgba(255,255,255,.22) 45%, rgba(255,255,255,.22) 46%, transparent 47%), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px)',
                backgroundSize: '190px 150px, 230px 190px, 42px 42px, 42px 42px',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950/70 via-ink-950/50 to-ink-950/90" />
            <div className="relative m-auto flex max-w-md flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-950/40 transition-transform group-hover:-translate-y-1">
                <MapPin className="h-8 w-8" />
              </span>
              <span className="mt-6 font-display text-2xl font-extrabold text-white">Автоцех</span>
              <span className="mt-2 text-ink-200">Казань, Меридианная ул., 26Б</span>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-colors group-hover:bg-primary-50">
                Открыть в Яндекс Картах
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

