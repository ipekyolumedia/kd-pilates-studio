import { useEffect, useRef, useState, type ReactNode } from "react";

import { KdMark } from "./kd-logo";
import {
  ABOUT,
  ADDRESS,
  CAMPAIGN_END,
  DIRECTIONS,
  GALLERY,
  INSTAGRAM,
  MAPS,
  MAP_EMBED,
  PHONE,
  PHONE_LABEL,
  REVIEWS,
  SERVICES,
  wa,
  type Service,
} from "./kd-data";


const HELLO = "Merhaba, web sitenizden yazıyorum. Dersleriniz hakkında bilgi alabilir miyim?";
const LEVELS = ["İlk kez deneyeceğim", "Biraz deneyimim var", "Düzenli yapıyorum"];
const DAYS = ["Hafta içi", "Hafta sonu", "Fark etmez"];
const TIMES = ["Sabah", "Öğle", "Akşam"];

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: "KD Pilates Studio",
  telephone: `+${PHONE}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Şehit Osman Avcı Mah. Kaplan Cd. 3J",
    postalCode: "06820",
    addressLocality: "Etimesgut",
    addressRegion: "Ankara",
    addressCountry: "TR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 39.9710195, longitude: 32.658759 },
  sameAs: [INSTAGRAM, MAPS],
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ico" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ico" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ico" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21.5S19 15 19 9.8A7 7 0 0 0 5 9.8C5 15 12 21.5 12 21.5Z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </svg>
  );
}
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="ico" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}
function Stars() {
  return (
    <span className="stars" role="img" aria-label="5 üzerinden 5 yıldız">
      ★★★★★
    </span>
  );
}

/** Yatay kaydırılan şerit: dokunmatikte parmakla, masaüstünde sürükleyerek ya da oklarla. */
function Strip({ title, note, label, children }: { title: string; note?: ReactNode; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = () => {
    const el = ref.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = (dir: number) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: "smooth" });
  const stop = () => {
    drag.current.on = false;
    ref.current?.classList.remove("dragging");
  };

  return (
    <>
      <div className="strip-head wrap">
        <div>
          <h2>{title}</h2>
          {note}
        </div>
        <div className="arrows">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={`${label}: önceki`}>
            <Arrow back />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={`${label}: sonraki`}>
            <Arrow />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="strip"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          drag.current.moved = false;
          if (e.pointerType !== "mouse" || e.button !== 0 || !ref.current) return;
          drag.current = { on: true, x: e.clientX, left: ref.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.on || !ref.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 6) {
            d.moved = true;
            ref.current.classList.add("dragging");
          }
          if (d.moved) ref.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={stop}
        onPointerLeave={stop}
        onClickCapture={(e) => {
          if (!drag.current.moved) return;
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }}
      >
        {children}
      </div>
    </>
  );
}

function ServiceDialog({ service, onClose, onPick }: { service: Service | null; onClose: () => void; onPick: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (service && !d.open) d.showModal();
    if (!service && d.open) d.close();
  }, [service]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {service && (
        <div className="sheet-in">
          <button type="button" className="sheet-x" onClick={onClose} aria-label="Kapat">
            <svg viewBox="0 0 24 24" className="ico" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <img src={service.image} alt={service.alt} />
          <div className="sheet-body">
            <h2 id="sheet-title">{service.name}</h2>
            <p className="lead">{service.lead}</p>
            <div className="acc acc-sm" key={service.id}>
              {service.details.map((d, i) => (
                <details key={d.title} name="ders-detay" open={i === 0}>
                  <summary>{d.title}</summary>
                  <p>{d.text}</p>
                </details>
              ))}
            </div>
            <div className="sheet-cta">
              <button type="button" className="btn btn-wine" onClick={() => onPick(service.id)}>
                Bu dersi seç
              </button>
              <a
                className="btn btn-line"
                href={wa(`Merhaba, web sitenizden yazıyorum. ${service.name} dersi hakkında bilgi alabilir miyim?`)}
                {...ext}
              >
                <WhatsAppIcon /> Hemen sor
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Chips({ legend, name, options, value, onChange }: { legend: string; name: string; options: { v: string; l: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o.v} className="chip">
            <input type="radio" name={name} checked={value === o.v} onChange={() => onChange(o.v)} />
            <span>{o.l}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
const plain = (a: string[]) => a.map((v) => ({ v, l: v }));

function Builder({ svc, setSvc }: { svc: string; setSvc: (id: string) => void }) {
  const [level, setLevel] = useState(LEVELS[0]);
  const [day, setDay] = useState(DAYS[0]);
  const [time, setTime] = useState(TIMES[2]);
  const [name, setName] = useState("");
  const service = SERVICES.find((s) => s.id === svc) ?? SERVICES[0];

  const message = [
    `Merhaba, web sitenizden yazıyorum.${name.trim() ? ` Ben ${name.trim()}.` : ""}`,
    "",
    `Ders: ${service.name}`,
    `Deneyim: ${level}`,
    `Uygun gün: ${day}`,
    `Uygun saat: ${time}`,
    "",
    "Boş saatler ve ücret hakkında bilgi alabilir miyim?",
  ].join("\n");

  return (
    <section className="builder wrap" id="randevu">
      <div className="builder-form">
        <h2>Dersini seç, mesajın hazır olsun</h2>
        <Chips legend="Hangi ders?" name="ders" value={service.id} onChange={setSvc} options={SERVICES.map((s) => ({ v: s.id, l: s.name }))} />
        <Chips legend="Pilates deneyimin" name="deneyim" value={level} onChange={setLevel} options={plain(LEVELS)} />
        <div className="two">
          <Chips legend="Gün" name="gun" value={day} onChange={setDay} options={plain(DAYS)} />
          <Chips legend="Saat" name="saat" value={time} onChange={setTime} options={plain(TIMES)} />
        </div>
        <label className="field">
          <span>Adın (istersen)</span>
          <input type="text" value={name} maxLength={40} autoComplete="given-name" onChange={(e) => setName(e.target.value)} />
        </label>
      </div>
      <div className="phone">
        <div className="phone-top">
          <span className="ava">
            <KdMark />
          </span>
          <span>
            <b>KD Pilates Studio</b>
            <small>{PHONE_LABEL}</small>
          </span>
        </div>
        <div className="phone-chat">
          <p className="bubble">{message}</p>
        </div>
        <a className="btn btn-green" href={wa(message)} {...ext}>
          <WhatsAppIcon /> WhatsApp’ta gönder
        </a>
      </div>
    </section>
  );
}

export default function Index() {
  const [open, setOpen] = useState<Service | null>(null);
  const [svc, setSvc] = useState(SERVICES[0].id);
  const [campaign, setCampaign] = useState(true);
  useEffect(() => setCampaign(Date.now() < Date.parse(CAMPAIGN_END)), []);

  const pick = (id: string) => {
    setSvc(id);
    setOpen(null);
    window.setTimeout(() => document.getElementById("randevu")?.scrollIntoView({ block: "start" }), 60);
  };

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      {campaign && (
        <a
          className="campaign"
          href={wa("Merhaba, web sitenizden yazıyorum. Yeni yıl kampanyanız hakkında bilgi alabilir miyim?")}
          {...ext}
        >
          <span>
            Yeni yıl kampanyası: <b>3200 TL’den</b> başlayan fiyatlar
          </span>
          <u>Bilgi al</u>
        </a>
      )}
      <header className="top wrap">
        <a href="#top" className="logo" aria-label="KD Pilates Studio ana sayfa">
          <KdMark />
          <span lang="en">Pilates Studio</span>
        </a>
        <nav aria-label="Ana menü">
          <a href="#dersler">Dersler</a>
          <a href="#yorumlar">Yorumlar</a>
          <a href="#studyo">Stüdyo</a>
          <a href="#iletisim">İletişim</a>
        </nav>
        <a href="#randevu" className="btn btn-wine btn-s">
          Dersini seç
        </a>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>Kendine ayırdığın en güzel saat.</h1>
            <p>
              Eryaman’da kadınlara özel reformer ve mat pilates. En fazla 4 kişilik gruplar, birebir
              ilgi ve Kardelen Hoca.
            </p>
            <div className="hero-cta">
              <a href="#randevu" className="btn btn-wine">
                Dersini seç
              </a>
              <a href={DIRECTIONS} className="btn btn-line" {...ext}>
                <PinIcon /> Yol tarifi
              </a>
            </div>
          </div>
          <div className="hero-pic">
            <img src="assets/hero.webp" width={1086} height={1448} alt="KD Pilates Studio’da gün ışığında reformer dersi" fetchPriority="high" />
            <a className="rate" href={MAPS} {...ext}>
              <b>5,0</b>
              <span>
                <Stars />
                <small>Google’da 11 yorum</small>
              </span>
            </a>
          </div>
        </section>

        <section id="dersler" className="band">
          <Strip title="Dersler" label="Dersler" note={<p>Ayrıntılar için bir derse dokun.</p>}>
            {SERVICES.map((s) => (
              <button type="button" className="card" key={s.id} onClick={() => setOpen(s)} aria-haspopup="dialog">
                <img src={s.image} alt={s.alt} loading="lazy" draggable={false} />
                <span className="card-t">
                  <b>{s.name}</b>
                  <span>{s.short}</span>
                </span>
                <span className="card-go">
                  <Arrow />
                </span>
              </button>
            ))}
          </Strip>
        </section>

        <Builder svc={svc} setSvc={setSvc} />

        <section id="yorumlar" className="reviews">
          <Strip
            title="Üyeler ne diyor?"
            label="Google yorumları"
            note={
              <p>
                <Stars /> Google’da 5,0 puan, 11 yorum
              </p>
            }
          >
            {REVIEWS.map((r) => (
              <figure className="review" key={r.name}>
                <blockquote tabIndex={r.text.length > 330 ? 0 : undefined}>{r.text}</blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  <Stars />
                </figcaption>
              </figure>
            ))}
            <a className="review review-more" href={MAPS} {...ext}>
              Yorumları Google’da gör
              <Arrow />
            </a>
          </Strip>
        </section>

        <section id="studyo" className="band">
          <Strip
            title="Stüdyodan kareler"
            label="Stüdyo fotoğrafları"
            note={
              <p>
                Daha fazlası{" "}
                <a href={INSTAGRAM} {...ext}>
                  @kdpilatesstudio
                </a>{" "}
                hesabında.
              </p>
            }
          >
            {GALLERY.map((g) => (
              <img key={g.src} className="shot" src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" draggable={false} />
            ))}
          </Strip>
          <div className="wrap">
            <div className="acc">
              {ABOUT.map((a) => (
                <details key={a.title} name="tanisma">
                  <summary>{a.title}</summary>
                  <div className="acc-sm">
                    {a.items.map((i) => (
                      <details key={i.q}>
                        <summary>{i.q}</summary>
                        <p>{i.a}</p>
                      </details>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="iletisim" className="contact wrap">
          <div>
            <h2>Eryaman’dayız, bekleriz</h2>
            <address>{ADDRESS}</address>
            <p>Haftanın 7 günü, randevuyla.</p>
            <div className="links">
              <a href={wa(HELLO)} {...ext}>
                <WhatsAppIcon /> WhatsApp
              </a>
              <a href={DIRECTIONS} {...ext}>
                <PinIcon /> Yol tarifi al
              </a>
              <a href={INSTAGRAM} {...ext}>
                <InstagramIcon /> @kdpilatesstudio
              </a>
            </div>
          </div>
          <iframe src={MAP_EMBED} title="KD Pilates Studio konumu" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span className="logo">
            <KdMark />
            <span lang="en">Pilates Studio</span>
          </span>
          <a href="https://www.ipekyolumedia.com" {...ext}>
            By İpekyolu Media
          </a>
        </div>
      </footer>

      <div className="dock" role="group" aria-label="Hızlı iletişim">
        <a href={wa(HELLO)} className="d-wa" aria-label="WhatsApp’tan yaz" {...ext}>
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
        <a href={INSTAGRAM} aria-label="Instagram" {...ext}>
          <InstagramIcon />
        </a>
        <a href={DIRECTIONS} aria-label="Konum ve yol tarifi" {...ext}>
          <PinIcon />
        </a>
      </div>

      <ServiceDialog service={open} onClose={() => setOpen(null)} onPick={pick} />
    </div>
  );
}
