type LogoProps = { tone?: 'dark' | 'light' };

export function Logo({ tone = 'dark' }: LogoProps) {
  const foreground = tone === 'light' ? 'text-midnight-white' : 'text-ink';
  return (
    <a className={`font-serif text-2xl leading-none tracking-tight ${foreground}`} href="/" aria-label="DevStream Solutions, accueil">
      DevStream <em className="text-midnight-cyan">Solutions</em>
    </a>
  );
}
