/**
 * Footer Component
 * Site footer with links and info
 */

import Link from "next/link";
import { SITE_CONFIG, SOCIAL_LINKS, NAVIGATION } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='border-t border-primary/10 bg-background/50 mt-20'>
      <div className='container mx-auto px-6 py-12'>
        {/* Footer Grid */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
          {/* Brand Section */}
          <div>
            <h3 className='font-bold text-lg mb-4'>{SITE_CONFIG.name}</h3>
            <p className='text-sm text-muted-foreground'>
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className='font-semibold mb-4'>Navigation</h4>
            <ul className='space-y-2'>
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className='text-sm text-muted-foreground hover:text-primary transition-colors'>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className='font-semibold mb-4'>Resources</h4>
            <ul className='space-y-2'>
              <li>
                <a
                  href='https://github.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-sm text-muted-foreground hover:text-primary transition-colors'>
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href='https://linkedin.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-sm text-muted-foreground hover:text-primary transition-colors'>
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href='https://twitter.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-sm text-muted-foreground hover:text-primary transition-colors'>
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className='font-semibold mb-4'>Contact</h4>
            <p className='text-sm text-muted-foreground mb-4'>
              Get in touch and let&apos;s create something great together.
            </p>
            <a
              href='mailto:your-email@example.com'
              className='text-primary hover:underline text-sm font-medium'>
              Send Email
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center'>
          <p className='text-sm text-muted-foreground'>
            © {currentYear} {SITE_CONFIG.author}. All rights reserved.
          </p>
          <p className='text-sm text-muted-foreground mt-4 md:mt-0'>
            Built with <span className='text-primary'>❤️</span> using Next.js &
            TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
