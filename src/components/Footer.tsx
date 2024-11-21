import Image from 'next/image';
import Link from 'next/link';
import { Button } from './Button';
import { TextField } from './Fields';
import qrCode from '@/images/qr-code.svg';
import { useTranslations } from 'next-intl';
import './Header/header.css';


function QrCodeBorder(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" {...props}>
      <path
        d="M1 17V9a8 8 0 0 1 8-8h8M95 17V9a8 8 0 0 0-8-8h-8M1 79v8a8 8 0 0 0 8 8h8M95 79v8a8 8 0 0 1-8 8h-8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-gray-200">
      {/* <Container> */}
        <div className="flex flex-col items-start justify-between gap-y-12 pb-6 pt-16 lg:flex-row lg:items-center lg:py-16" >
          <div>
          <div className="flex flex-col ml-3 footer-logo items-center text-gray-900">
  <Image
    style={{ maxWidth: "200px", height: "auto" }}
    src="/images/favicon.png"
    alt="logo"
    width={250}
    height={75}
    className=""
  />
  {/* <p className="mt-2 text-sm text-gray-500 text-center">invert at perfect time</p> */}
</div>

            {/* <nav className="mt-11 flex gap-8">
              <NavLinks />
            </nav> */}
          </div>
          <div className="group relative -mx-4 flex items-center self-stretch p-4 transition-colors hover:bg-gray-100 sm:self-auto sm:rounded-2xl lg:mx-0 lg:self-auto lg:p-6">
            <div className="relative flex h-24 w-24 flex-none items-center justify-center">
              <QrCodeBorder className="absolute inset-0 h-full w-full stroke-gray-300 transition-colors group-hover:stroke-cyan-500" />
              <Image src={qrCode} alt="" unoptimized />
            </div>
            <div className="ml-8 lg:w-64 logo-text">
              <p className="text-base font-semibold text-gray-900">
                <Link href="#">
                  <span className="absolute inset-0 sm:rounded-2xl" />
                  {t('downloadApp')}
                </Link>
              </p>
              <p className="mt-1 text-sm text-gray-700">
                {t('scanQRCode')}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col px-4 items-center border-t border-gray-200 pb-12 pt-8 md:flex-row-reverse md:justify-between md:pt-6">
          <form className="flex w-full justify-center md:w-auto">
            <TextField
              type="email"
              aria-label={t('email_placeholder')}
              placeholder={t('email_placeholder')}
              autoComplete="email"
              required
              className="w-60 min-w-0 shrink "
            />
            <Button type="submit"  className="ml-4 footer-logo flex-none">
              <span className="hidden lg:inline ">{t('join_newsletter')}</span>
              <span className="lg:hidden logo-text ">{t('join_newsletter_short')}</span>
            </Button>
          </form>
          <p className="mt-6 text-sm text-gray-500 md:mt-0">
            &copy; {t('all_rights_reserved')} {new Date().getFullYear()}
          </p>
        </div>
      {/* </Container> */}
    </footer>
  );
}
