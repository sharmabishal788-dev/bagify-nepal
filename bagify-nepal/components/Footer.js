import Image from "next/image";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-paper border-t border-hairline pt-16 pb-8">
      <div className="container-x grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/images/logo.png"
              alt="Bagify Nepal"
              width={36}
              height={36}
              className="h-8 w-8 object-contain"
            />
            <span className="font-display text-base tracking-widest2 text-ink">
              BAGIFY <span className="text-gold-dark">NEPAL</span>
            </span>
          </div>
          <p className="font-body text-sm text-stone max-w-sm leading-relaxed">
            Premium backpacks and side bags, designed for city life and everyday
            adventures. Carry more, carry it well.
          </p>
        </div>

        <div>
          <h4 className="font-body text-xs uppercase tracking-wideish text-ink mb-4">
            Shop
          </h4>
          <ul className="space-y-2 font-body text-sm text-stone">
            <li><a href="#shop" className="hover:text-gold-dark transition-colors">All Bags</a></li>
            <li><a href="#why" className="hover:text-gold-dark transition-colors">Why Bagify</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-xs uppercase tracking-wideish text-ink mb-4">
            Get In Touch
          </h4>
          <ul className="space-y-3 font-body text-sm text-stone">
            <li>
              <a
                href="https://wa.me/9779708553492"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold-dark transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp Order
              </a>
            </li>
            <li className="flex items-center gap-3 pt-1">
              <a href="#" aria-label="Instagram" className="hover:text-gold-dark transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-gold-dark transition-colors">
                <Facebook size={18} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row justify-between gap-2">
        <p className="font-body text-xs text-stone/70">
          &copy; {new Date().getFullYear()} Bagify Nepal. All rights reserved.
        </p>
        <p className="font-body text-xs text-stone/70">
          Kathmandu, Nepal
        </p>
      </div>
    </footer>
  );
}
