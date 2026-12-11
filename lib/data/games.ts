/**
 * The games and Unity/Blender tooling back-catalogue, moved here from
 * spark-games.co.uk when that site was retired in December 2026. It was
 * `products.json` there, loaded over fetch and rendered by
 * `assets/js/load-sections.js`.
 *
 * Deliberately NOT merged into lib/data/apps.ts. These are a closed
 * back-catalogue on third-party storefronts (Unity Asset Store, Blender
 * Market, itch.io, GitHub), not the SaaS products the landing page sells, and
 * they are grouped and styled on their own terms under /gaming. Keeping the
 * two catalogues apart is what makes the section droppable in one commit if it
 * ever stops earning its place.
 */

/** Where a game or tool actually lives. Keyed for the icon and the label. */
export type GameLinkType = 'unity' | 'blender' | 'itch' | 'github' | 'website';

export interface GameLink {
  type: GameLinkType;
  url: string;
}

export interface GameProduct {
  id: string;
  name: string;
  description: string;
  /** Under /public/imgs/gaming. GIFs are served unoptimised so they animate. */
  image: string;
  links: GameLink[];
}

export interface GameCategory {
  id: string;
  name: string;
  /** Shown under the heading, as the old site's category blurb did. */
  description: string;
  items: GameProduct[];
}

export const gameCategories: GameCategory[] = [
  {
    id: 'games',
    name: 'Games',
    description: 'Fun and engaging games for all platforms',
    items: [
      {
        id: 'space-trace',
        name: 'Space Trace',
        description: 'A fun fusion of Amongus, Rick and Morty & Cartoon Network characters.',
        image: '/imgs/gaming/space-trace.jpg',
        links: [{ type: 'itch', url: 'https://spark8.itch.io/' }],
      },
    ],
  },
  {
    id: 'dev-tools',
    name: 'Game Dev Tools',
    description: 'Professional tools for Unity and game development',
    items: [
      {
        id: 'multiplay',
        name: 'MultiPlay',
        description:
          'Opens Multiple Unity Editor Windows to test Multiplayer games without building every time!',
        image: '/imgs/gaming/multiplay.gif',
        links: [
          { type: 'unity', url: 'https://assetstore.unity.com/publishers/46749?aid=1011lds77' },
        ],
      },
      {
        id: 'tidy-monkey',
        name: 'Tidy Monkey',
        description:
          'Batch operations to Organize, Decimate, Change pivot point, Fix Rotation, Clean up unused Materials & Textures and easily export assets in FBX format.',
        image: '/imgs/gaming/tidy-monkey.png',
        links: [{ type: 'blender', url: 'https://blendermarket.com/products/tidy-monkey' }],
      },
      {
        id: 'spark-core',
        name: 'Spark Core',
        description:
          'A simple to use Unity3D framework built for code reusability and testability. Simplifies Unity development by automating dependency injection.',
        image: '/imgs/gaming/spark-core.png',
        links: [{ type: 'github', url: 'https://github.com/muammar-yacoob/SparkCore' }],
      },
      {
        id: 'unity-git-actions',
        name: 'Unity Git-Actions',
        description: 'Automate Unity Tests, Builds & Deployment with Ease.',
        image: '/imgs/gaming/unity-git-actions.jpg',
        links: [{ type: 'github', url: 'https://github.com/muammar-yacoob/Unity-GitActions' }],
      },
      {
        id: 'sketchfab-browser',
        name: 'Sketchfab Browser',
        description:
          'A Unity Editor extension to search, preview, and import 3D models from Sketchfab directly.',
        image: '/imgs/gaming/sketchfab-browser.png',
        links: [
          { type: 'github', url: 'https://github.com/muammar-yacoob/Unity-Sketchfab-Browser' },
        ],
      },
      {
        id: 'poseidon',
        name: 'Poseidon',
        description:
          'A generic Unity Pooling System that you can easily use without making major modifications to your existing code.',
        image: '/imgs/gaming/poseidon.gif',
        links: [
          { type: 'unity', url: 'https://assetstore.unity.com/publishers/46749?aid=1011lds77' },
        ],
      },
      {
        id: 'scriptable-observer',
        name: 'Scriptable Observer',
        description:
          "A clean implementation of Observer Game Design Pattern utilizing Unity's Scriptable Objects.",
        image: '/imgs/gaming/scriptable-observer.gif',
        links: [
          { type: 'unity', url: 'https://assetstore.unity.com/publishers/46749?aid=1011lds77' },
        ],
      },
      {
        id: 'collider-x',
        name: 'Collider X',
        description:
          'Generates & replaces colliders easily based on mesh topology - Vertices Count and Mesh Dimensions.',
        image: '/imgs/gaming/collider-x.gif',
        links: [
          { type: 'unity', url: 'https://assetstore.unity.com/publishers/46749?aid=1011lds77' },
        ],
      },
      {
        id: 'unity-injectinator',
        name: 'Unity Injectinator',
        description: 'Lightweight dependency injection framework for Unity.',
        image: '/imgs/gaming/unity-injectinator.jpg',
        links: [{ type: 'github', url: 'https://github.com/muammar-yacoob/Injectinator' }],
      },
    ],
  },
];

/** Label shown on a product's link pill. */
export const gameLinkLabels: Record<GameLinkType, string> = {
  unity: 'Asset Store',
  blender: 'Blender Market',
  itch: 'itch.io',
  github: 'GitHub',
  website: 'Website',
};

/** Every product across the categories, flattened. */
export function allGameProducts(): GameProduct[] {
  return gameCategories.flatMap((category) => category.items);
}

export function getGameProduct(id: string): GameProduct | undefined {
  return allGameProducts().find((item) => item.id === id);
}

/**
 * The card's own click target. Every product in this catalogue is hosted
 * somewhere else, so the first link is the destination; a product with none
 * would be unreachable, which the catalogue test forbids.
 */
export function gameProductHref(product: GameProduct): string {
  return product.links[0]?.url ?? '';
}

/** Animated artwork has to bypass the image optimiser to stay animated. */
export function isAnimated(image: string): boolean {
  return image.endsWith('.gif');
}
