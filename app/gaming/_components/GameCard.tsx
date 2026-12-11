import { Boxes, ExternalLink, Gamepad2, Github, Globe } from 'lucide-react';
import Image from 'next/image';
import {
  type GameLinkType,
  type GameProduct,
  gameLinkLabels,
  gameProductHref,
  isAnimated,
} from '@/lib/data/games';
import styles from '../gaming.module.css';

const linkIcons: Record<GameLinkType, React.ElementType> = {
  unity: Boxes,
  blender: Boxes,
  itch: Gamepad2,
  github: Github,
  website: Globe,
};

/**
 * One product in the catalogue: full-width artwork over the copy, with the
 * storefront pills underneath, exactly as the old `.product-card` rendered it.
 *
 * Server component. Nothing here is interactive beyond links, and the hover
 * behaviour is CSS, so this costs nothing on the client.
 */
export function GameCard({
  product,
  priority = false,
}: {
  product: GameProduct;
  priority?: boolean;
}) {
  const href = gameProductHref(product);

  return (
    <article className={styles.card}>
      <a href={href} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={1200}
          height={675}
          priority={priority}
          /* Animated artwork is half the charm of this catalogue, and the
             optimiser would flatten a GIF to a still WebP. */
          unoptimized={isAnimated(product.image)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.cardImage}
        />
      </a>
      <div className="p-5">
        <h3 className={`${styles.cardTitle} mb-2`}>{product.name}</h3>
        <p className={`${styles.cardBody} mb-4`}>{product.description}</p>
        <div className="flex flex-wrap gap-2.5">
          {product.links.map((link) => {
            const Icon = linkIcons[link.type] ?? ExternalLink;
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkPill}
              >
                <Icon className="w-3.5 h-3.5" />
                {gameLinkLabels[link.type]}
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}
