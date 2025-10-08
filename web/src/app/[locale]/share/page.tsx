import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { title, subtitle } from '@/components/primitives';
import { Button } from '@nextui-org/button';
import { Card, CardBody, CardHeader } from '@nextui-org/card';
import { Input } from '@nextui-org/input';
import { Snippet } from '@nextui-org/snippet';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ShareButtons } from '@/components/share-buttons';
import { Link } from '@/navigation';
import { ArrowRightIcon } from '@/components/icons';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: 'share' });
  return {
    title: t('seo.title'),
    description: t('seo.description')
  };
}

interface Props {
  params: { locale: string };
  searchParams: { resultId?: string };
}

export default function SharePage({ 
  params: { locale }, 
  searchParams: { resultId } 
}: Props) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('share');
  const r = useTranslations('results');

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-lg text-center justify-center">
        <h1 className={title()}>
          {t('title')}
        </h1>
        <h2 className={subtitle({ class: 'mt-4' })}>
          {t('description')}
        </h2>
      </div>

      <div className="mt-8 w-full max-w-2xl space-y-6">
        {resultId ? (
          <>
            {/* Share existing result */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">{t('shareResult')}</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <p className="text-sm text-default-600">
                  {t('shareResultDescription')}
                </p>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t('shareLink')}</label>
                  <Snippet 
                    symbol=""
                    variant="bordered"
                    className="w-full"
                  >
                    {`${typeof window !== 'undefined' ? window.location.origin : 'https://bigfive-test.com'}/${locale}/result/${resultId}`}
                  </Snippet>
                </div>

                <ShareButtons 
                  url={`${typeof window !== 'undefined' ? window.location.origin : 'https://bigfive-test.com'}/${locale}/result/${resultId}`}
                  title={r('shareTitle')}
                  description={r('shareDescription')}
                />

                <div className="pt-4">
                  <Link href={`/result/${resultId}`}>
                    <Button 
                      color="primary" 
                      variant="flat"
                      endContent={<ArrowRightIcon />}
                    >
                      {t('viewResult')}
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </>
        ) : (
          <>
            {/* No result to share */}
            <Card>
              <CardBody className="text-center space-y-4">
                <h3 className="text-lg font-semibold">{t('noResult')}</h3>
                <p className="text-default-600">
                  {t('noResultDescription')}
                </p>
                
                <div className="flex gap-4 justify-center">
                  <Link href="/test">
                    <Button color="primary">
                      {t('takeTest')}
                    </Button>
                  </Link>
                  
                  <Link href="/result">
                    <Button variant="bordered">
                      {t('findResult')}
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>

            {/* General sharing */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">{t('shareTest')}</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <p className="text-sm text-default-600">
                  {t('shareTestDescription')}
                </p>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t('testLink')}</label>
                  <Snippet 
                    symbol=""
                    variant="bordered"
                    className="w-full"
                  >
                    {`${typeof window !== 'undefined' ? window.location.origin : 'https://bigfive-test.com'}/${locale}/test`}
                  </Snippet>
                </div>

                <ShareButtons 
                  url={`${typeof window !== 'undefined' ? window.location.origin : 'https://bigfive-test.com'}/${locale}/test`}
                  title={t('shareTestTitle')}
                  description={t('shareTestDescription')}
                />
              </CardBody>
            </Card>
          </>
        )}

        {/* Export options */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">{t('exportOptions')}</h3>
          </CardHeader>
          <CardBody className="space-y-4">
            <p className="text-sm text-default-600">
              {t('exportDescription')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                variant="bordered" 
                disabled={!resultId}
                className="h-auto p-4 flex-col items-start"
              >
                <span className="font-semibold">{t('exportPDF')}</span>
                <span className="text-xs text-default-500">{t('exportPDFDescription')}</span>
              </Button>
              
              <Button 
                variant="bordered" 
                disabled={!resultId}
                className="h-auto p-4 flex-col items-start"
              >
                <span className="font-semibold">{t('exportJSON')}</span>
                <span className="text-xs text-default-500">{t('exportJSONDescription')}</span>
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
