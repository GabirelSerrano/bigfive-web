'use client';

import { Button, Tooltip } from '@nextui-org/react';
import { CopyIcon, FacebookIcon, TwitterIcon } from './icons';
import { Link as NextUiLink } from '@nextui-org/link';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { useTranslations } from 'next-intl';

interface ShareButtonsProps {
  url: string;
  title?: string;
  description?: string;
}

export function ShareButtons({ url, title, description }: ShareButtonsProps) {
  const [_, copy] = useCopyToClipboard();
  const t = useTranslations('shareLinks');

  const handleCopy = (text: string) => async () => await copy(text);

  const shareTitle = title || 'Big Five Personality Test';
  const shareDescription = description || 'Take the free personality test';
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(shareTitle);
  const encodedDescription = encodeURIComponent(shareDescription);

  return (
    <div className="flex items-center gap-2">
      <Tooltip color='secondary' content={t('shareFacebook')}>
        <Button
          isIconOnly
          aria-label={t('shareFacebook')}
          radius='full'
          size='md'
          variant='light'
          as={NextUiLink}
          isExternal
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        >
          <FacebookIcon size={48} />
        </Button>
      </Tooltip>
      
      <Tooltip color='secondary' content={t('shareTwitter')}>
        <Button
          isIconOnly
          aria-label={t('shareTwitter')}
          radius='full'
          size='md'
          variant='light'
          target='_blank'
          as={NextUiLink}
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        >
          <TwitterIcon size={42} />
        </Button>
      </Tooltip>
      
      <Tooltip color='secondary' content={t('copyLink')}>
        <Button
          isIconOnly
          aria-label={t('copyLink')}
          radius='full'
          size='md'
          variant='light'
          onPress={handleCopy(url)}
        >
          <CopyIcon size={42} />
        </Button>
      </Tooltip>
    </div>
  );
}
