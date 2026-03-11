import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6 text-primary-foreground"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </div>
              <span className="text-xl font-bold">
                Busc<span className="text-primary">arro</span>
              </span>
            </Link>
            <p className="text-neutral-400 max-w-md leading-relaxed">
              Todos os carros, em um só lugar. Buscamos em Webmotors, iCarros, Mobiauto, OLX e muito mais — ao mesmo tempo.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navegação</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/buscar" className="text-neutral-400 hover:text-white transition-colors">
                  Buscar veículos
                </Link>
              </li>
              <li>
                <Link href="/favoritos" className="text-neutral-400 hover:text-white transition-colors">
                  Meus favoritos
                </Link>
              </li>
              <li>
                <Link href="/comparar" className="text-neutral-400 hover:text-white transition-colors">
                  Comparar veículos
                </Link>
              </li>
            </ul>
          </div>

          {/* Sobre */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Sobre</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  Termos de uso
                </Link>
              </li>
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Buscarro. Todos os direitos reservados.
          </p>
          <p className="text-neutral-500 text-sm">
            Feito com carinho para encontrar o carro dos seus sonhos.
          </p>
        </div>
      </div>
    </footer>
  )
}
