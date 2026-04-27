import { MessageCircle, Phone, MapPin, Code2 } from "lucide-react";

const WHATSAPP_NUMBER = "201017323586";
const PHONE_DISPLAY = "01017323586";
const ADDRESS = "العريش، شمال سيناء";
const ADDRESS_DETAILS = "شارع الجيش خلف صيدلية سدرى";
const MAP_URL = "https://maps.app.goo.gl/SgWkN9NmV8YAtmxi6";
const DEV_PHONE = "01120878950";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/40 bg-gradient-to-b from-background to-card/40 overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4 py-14">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Logo + Name */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full" />
              <img
                src="/logo.jpeg"
                alt="شركة الاهرام الحديثة"
                className="relative h-20 w-20 md:h-24 md:w-24 rounded-2xl object-cover ring-2 ring-primary/40 shadow-2xl"
              />
            </div>
            <div>
              <h3 className="font-extrabold text-2xl md:text-3xl text-primary tracking-tight">
                شركة الاهرام الحديثة
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                لادوات المعمار و السباكة و الكهرباء و التوريدات
              </p>
            </div>
          </div>

          {/* Contact pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-5 py-3 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 hover:border-[#25D366]/60 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white shadow-md">
                <MessageCircle className="h-5 w-5" fill="currentColor" />
              </span>
              <span className="font-semibold text-foreground" dir="ltr">
                واتساب
              </span>
            </a>

            <a
              href={`tel:${PHONE_DISPLAY}`}
              className="group flex items-center gap-3 px-5 py-3 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 hover:border-primary/60 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-primary-foreground shadow-md">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-semibold text-foreground" dir="ltr">
                {PHONE_DISPLAY}
              </span>
            </a>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-5 py-3 rounded-full bg-card/60 border border-border/60 hover:bg-card/80 hover:border-primary/40 transition-all duration-300 shadow-lg"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-secondary-foreground shadow-md">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="flex flex-col items-start">
                <span className="font-semibold text-foreground leading-tight">{ADDRESS}</span>
                <span className="text-[10px] text-muted-foreground">{ADDRESS_DETAILS}</span>
              </div>
            </a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Copyright and Developer Info */}
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <p className="text-xs md:text-sm">
              &copy; {new Date().getFullYear()} شركة الاهرام الحديثة. جميع الحقوق
              محفوظة.
            </p>
            
            <a 
              href={`https://wa.me/2${DEV_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] opacity-60 hover:opacity-100 transition-opacity"
            >
              <Code2 className="h-3 w-3" />
              <span>كودو للمواقع و الخدمات البرمجية {DEV_PHONE}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
