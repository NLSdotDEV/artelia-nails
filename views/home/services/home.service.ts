export interface ImageAsset {
  src: string;
  alt: string;
}

export interface LinkAction {
  label: string;
  href: string;
}

export interface AboutMosaicTile extends ImageAsset {
  id: string;
  caption: string;
}

export interface FeaturedServiceItem extends ImageAsset {
  id: string;
  tag: string;
  tagTone: "bordeaux" | "gold" | "soft" | "rose";
  title: string;
  description: string;
  duration: string;
  price: string;
  bookingHref: string;
}

export interface GalleryItem extends ImageAsset {
  id: string;
  caption: string;
}

export interface PolaroidReelItem extends ImageAsset {
  id: string;
  transformClass: string;
}

export interface OpeningHourItem {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface HomePageData {
  header: {
    brand: string;
    subtitle: string;
    navLinks: LinkAction[];
    cta: LinkAction;
  };
  hero: {
    eyebrowNotice: string;
    accentImage: ImageAsset;
    headlineLine1: string;
    headlineItalic: string;
    headlineLine2: string;
    discoverCta: LinkAction;
    videoWidget: {
      image: ImageAsset;
      title: string;
      subtitle: string;
    };
    featuredImage: ImageAsset;
    sealText: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    badgePercent: string;
    badgeTitle: string;
    badgeSubtitle: string;
    leftTiles: AboutMosaicTile[];
    rightTiles: AboutMosaicTile[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeaturedServiceItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
    instagramCta: LinkAction;
  };
  bannerCta: {
    polaroidCards: PolaroidReelItem[];
    title: string;
    description: string;
    availabilityLabel: string;
    bookingCta: LinkAction;
    paymentMethodsNote: string;
  };
  footer: {
    brand: string;
    description: string;
    addressLines: string[];
    hoursTitle: string;
    hours: OpeningHourItem[];
    navTitle: string;
    navLinks: LinkAction[];
    conciergeTitle: string;
    conciergeDescription: string;
    phoneLabel: string;
    phoneHref: string;
    email: string;
    copyright: string;
    legalLinks: LinkAction[];
  };
  concierge: {
    ariaLabel: string;
    label: string;
    href: string;
  };
}

const WHATSAPP_BASE = "https://wa.me/2250700000000";

export function getHomePageData(): HomePageData {
  return {
    header: {
      brand: "Artélia",
      subtitle: "Nail’s Beauty • Daloa",
      navLinks: [
        { label: "Accueil", href: "#accueil" },
        { label: "L'Atelier", href: "#atelier" },
        { label: "Prestations", href: "#prestations" },
        { label: "Galerie", href: "#galerie" },
        { label: "Contact", href: "#contact" },
      ],
      cta: {
        label: "Réserver un soin",
        href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20je%20souhaite%20prendre%20rendez-vous`,
      },
    },
    hero: {
      eyebrowNotice: "Formules Véganes & Manucure Russe • Daloa",
      accentImage: {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR3Q4QosdVKHp3cO1OFSsZ4YC6CB9tmxr-ahQXsWzt2iDwbJ1CVYL0EOkQ2A1MUifzb6ZuiiF31qgpO5gO7TPu4C9qDi9yd29FLE7UCm6_lgkx5kXjqhb0svMYm-DrWg8TnK-G2idiH25LqzQy5Z7OFTCF82_cz8F2hhjgH4Jo9rCLkqB4_0IJ6xvfIZ2RFAvyxKlTGgX_-mFRV5Qm5ZE2p8gKG42SRLALAz2ZgW0",
        alt: "Détail manucure nude poudrée",
      },
      headlineLine1: "L'ART DE L'ONGLE",
      headlineItalic: "pour vos plus",
      headlineLine2: "BEAUX MOMENTS.",
      discoverCta: {
        label: "Découvrir l'Atelier",
        href: "#prestations",
      },
      videoWidget: {
        image: {
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOxNtTOBM3PbupBdNIB_u0A6-Ih1UZ-CDdKCBdy9G-QPHH5UQLLYKopaOed_D4i5Cp0g8RT1zMnxaOY0RJg84nlmkKKFnbiuYXbH-nUXn0Bl_emgT1S5OZzer760DND6v4ntcdnlKrmDHtz4ITOUSt42zPU4TFJDVDvWysalaeHc2sezs5jFp8OAUfox-W11Zi7bg__8DjcKXwVQDU5haY6D_W3-Nu2DxvhRdAFfI",
          alt: "Atelier manucure en fleurs",
        },
        title: "Le Geste d'Artiste",
        subtitle: "Immersion au cœur de notre salon de manucure à Daloa.",
      },
      featuredImage: {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeQwrgU3d_IHH-NLwCk00y3LsOJJqgq-qF6-UnIbIeSCD7IhSrscZjEW8zmLwQXbdKt7INgq7t5P0J3_yWNGpeymJbb3K48fNcG6kePwva5R8t_9aDwifc2Z0z7sgrMk_DX5qFxS9wG1AEQwjhXI0FKlJp_TWx1JQfxZoVvoQuNQWnXjajs1brtktzOLCDq68mY6z4WTvneUxQhX8WcUEqOwl8cQXPP7QpnBpvygs",
        alt: "Mains sublimées tenant un bouquet printanier fleuri",
      },
      sealText: "• ARTÉLIA EXPERTS IN TOWN • DALOA •",
    },
    about: {
      eyebrow: "À Propos d'Artélia",
      title: "Une Beauté Haute Couture Accessible & Raffinée",
      description:
        "Niché au cœur de Daloa, notre atelier célèbre l’élégance ivoirienne alliée à la rigueur des protocoles russes. Chaque pose est une pièce unique réalisée avec des gels premium et une stérilisation de grade médical certifiée.",
      badgePercent: "100%",
      badgeTitle: "Stérilisation Autoclave",
      badgeSubtitle: "Normes Hospitalières Européennes",
      leftTiles: [
        {
          id: "tile-left-1",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAL7wkjF6jPD2J4rywbXdeExcPBPQ7u_7e4c8SBTcZhXPeYehdZ1aenbZizMOzp8dWC1Hev5Fx85DUNIGagmnP-Q_uYP9BcuxheqOMoWb3AxSOhrkLukEBZAXlxkA8f7eFNEsP246zl7ms1kzohaMYXB6gqq6GxM_oPqUN03m5nrbkoH474baQzwcbYd-YylhShCaMbQXatp2w5llNGFvZgxPO26MyuG60yhmY9AC4",
          alt: "Élégante dégustation cocktail et soin d'ongles",
          caption: "Expérience Privilège",
        },
        {
          id: "tile-left-2",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3E1Ss-YqqmM3mwIHtVEbcD-fCsoTecGrC88thm49PIOARb1ctqUXU0FxBcmxb3mIf7nXG9oRlfyJmUX6g24P8uwEmb5QLIgmrLvvpCih77TEBgcPZxF-ms9dqS8czjkDvyX0QVo0R1odajdjGrk-PGFNCzxX6g9bfg5u8T_5uwRclb4KhJsa4jRmyLUfZwj59AvoIlTKl-iuaV-s5SOtyMEkJ0SFI5XqrKHEw5cU",
          alt: "Cliente raffinée souriante au salon",
          caption: "Écoute & Conseils Sur-Mesure",
        },
      ],
      rightTiles: [
        {
          id: "tile-right-1",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhE3HDjCIv7OraA2P_4yw8AR8c0jtB9F0q248Q2c5tgmY5cWqWgS6VOarAKUGHqyhxNn6AeThpC_NNSpAsHatldkpAwpOAo266eo_feDmM7hr5H7Mb1PnPhdCwP53wbuv52Lz_wsbsNgRsYlI-017RTAwRcnKQrSpCYznkXnrphxL-6OX9aJWjzC_wl6uW_g3dmsa7-5wDf0fI34fKAJRv4pvwv4C6ohpo__lc9aI",
          alt: "Flacon de vernis et pétales roses délicats",
          caption: "Vernis 10-Free Végans",
        },
        {
          id: "tile-right-2",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-srEda3VJQ0TN_FbGtcs1Dw3T6Q6J72eLDO5mT1vXhoAgQd6ZambMkPC5huuLWTDDVXD-TcVmh4piuGU4DlKxuIP5wwPQnp803n_yQfdRd7f3QtlhhYC7s7-0WmkMU-0Xta4fLRtuyVEt3cPh57PUxaIDs6plP4ddi4fdK44wl0TUnmvii68FOHQOwHXZ7K8qEUcDHXKkig7vsdhWy_5mFCBu75F1FJn_Y54Lq2Y",
          alt: "Manucure argentée scintillante en gros plan",
          caption: "Finitions Miroir & Chrome",
        },
      ],
    },
    services: {
      eyebrow: "Nos Prestations",
      title: "Prestations Vedettes",
      subtitle:
        "Des rituels précis, indolores et durables jusqu'à 5 semaines",
      items: [
        {
          id: "manucure-russe-signature",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAphIuMdxqrGxOd1CDEcrq4qijKx0DWZfBX7N8GnkM7Cv05rFTffvy259uC1aH-x6fGMKLzt13CU11UD7aFTfzcFxhKfQW3M5_sGWR1M7JGelPOUg5Hu802TChPAZXozukmqTFRvgr_aAe2WRLeyykwxd3e4c2Awbk0n-wEnm-BfWpwno-n1PSh9WQDPGlrpZHJ7b48tp0oqiG4thUUTdXuAAv3KdpD3O80qhqS-Wo",
          alt: "Manucure Russe Signature",
          tag: "Best-Seller",
          tagTone: "bordeaux",
          title: "Manucure Russe Signature",
          description:
            "Nettoyage profond des cuticules à l’embout diamant, gainage kératine et couleur sous la cuticule.",
          duration: "Durée: 1h45",
          price: "45 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Manucure%20Russe%20Signature`,
        },
        {
          id: "pose-gel-nail-art-3d",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEvnyFvTF6k_jq1RVQgXbWxEA-mrwhU5fotZEtkc6iLtfsJiaLC7kOA9IUXhZal4AF3g8kEnHPbEWljmnUuEQ3OQvBfbZrznIb0zC28qju8d3vogsYIpjb22frEXu76PnbQaZMXUhnqQoCnXWpE7hSZPtMXHQKfUmfO5QUbHc_QODExL7nScC9Okqhcq7mj6GS2psJYlgF52j6aHDYPTdNADBMHGSdKjyoENldsMg",
          alt: "Pose Gel Artistique & Nail Art 3D",
          tag: "Haute Couture",
          tagTone: "gold",
          title: "Pose Gel & Nail Art 3D",
          description:
            "Extensions chablons sans capsules, design nacré, bijoux d'ongles, dorures et reliefs artistiques.",
          duration: "Durée: 2h30",
          price: "65 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Pose%20Gel%20%26%20Nail%20Art%203D`,
        },
        {
          id: "pedicure-spa-eclat",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_N54TE4ltqhW-ALnaLacyTWR9g_hJIWiYobt2B_bbgua02GKmQ3driVSDzCtZKnky1vK_Le3eH1jf2beS1okkxsNIrDsAtVpk9EzzcyCxLtf_TaHxdNvQKstsP-CjZ45kww5euoWyqf7hL2k1ebZNwggVo_zh5rc996VpmanfGD8_pn1TC8LLVItX7VxfSTkV6XBHvEtQkt74DQQQ9OlhToQ-aCXXWkSPp9UYxqk",
          alt: "Pédicure Spa & Soin Éclat",
          tag: "Relaxation",
          tagTone: "soft",
          title: "Pédicure Spa & Soin Éclat",
          description:
            "Bain relaxant aux pétales, gommage sel de Guérande, soin des talons râpe médicale et pose semi-permanent.",
          duration: "Durée: 1h30",
          price: "35 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Pédicure%20Spa%20%26%20Soin%20Éclat`,
        },
        {
          id: "gainage-chrome-glazed",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi_zwmVLcrhN7FiPnKwWVoSyWd7sU4Um0SGLmsj3QFdBxMCtLDexPFmQsLJ7BMKLARXWLfm3tXCXmW2kNjo8D49LKDYH3Mj4uixL5bCGQxXRAIj17L0116Vcxo18LZFb-xRFtLsng2NCnfez4y_NDs1o4rsO8XlI81cke218BxAj_2NgCJtgfDo_pV_of8TdarBmlo39WzokNzPOqJ_0Ul4AhwNvB2gUVjiGa-8xw",
          alt: "Renfort Gainage & Chrome Rosé",
          tag: "Tendance",
          tagTone: "rose",
          title: "Gainage & Chrome Glazed",
          description:
            "Soin fortifiant structurel pour ongles naturels, finition poudre de nacre chromée façon donut glaze.",
          duration: "Durée: 1h15",
          price: "40 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20le%20Gainage%20%26%20Chrome%20Glazed`,
        },
      ],
    },
    gallery: {
      eyebrow: "Our Gallery",
      title: "Notre Galerie de Créations",
      subtitle: "Réalisations exclusives par nos Nail Artists de Daloa",
      items: [
        {
          id: "gallery-1",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWuA-hM4LUeuHjMfy0caU-Zbt8vpPYPPOdr_qeb3s-E9nSh5wgkfWGdGqs9SIecUyxBYVOUJjUeEXRt0kZEN4fH79wXbPXlw1PRtMmlkbOIMNpU6JSv8XRVHO8uKOeG69UttxKflkYZcAT6UKCqJQu1KOu223QYRsQBsywkBMMODQjGgxbW8jBw-jJMv70mCcb8HqLOHkD5J2YGWIceNlNWmgzlqwtB3N6r4xprlY",
          alt: "Nail Art Love Rouge Bordeaux",
          caption: "Nail Art Calligraphie • Saint-Valentin",
        },
        {
          id: "gallery-2",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDUH4X6Jraz_rdB0J4SmFwlD9PNR5AzQHBCNwssd0sPT7-f1GKB9DDfgWINKvJgR0NTne6IgJPLzehUcFPZWhvnl6Llg1eI8C5pQx6JNAmCVvKvm4S8gbh7cXDNnKk01xkTsjriUwuz_jR4S2HRNvsZZ0p87H0aLUE-KD-dNBM_ynKq5GuD6zGJyoI4NBrbYaPuBUSlSJw44-fMadLbJFYFDm0Kugc75WBGrOQ6cg",
          alt: "Manucure Bleu Ciel Miroir",
          caption: "Pastel Glacé & Forme Carrée Soft",
        },
        {
          id: "gallery-3",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_tXXv8ak3Z9WaKwMvAk5FNIStlX3aKr9X0Kn_Jw1W-Qqdp84CVzM8a37gcRl1CiBqdEIGt0B091URiil9KZ3ZZLZ5mGHjAK5Fpd1_iA6IU5qixBhFfTrY2ssysKqp8eZLs81f-3bPofZJRT8zBlERoJYJCFc1Xjgl1BZWTHxOc7NWPJIEkYBO3QFcbFoZL278CbZLjaAGH7wF5k3oFZnb0kTVR9QM6PXd5LdDKvY",
          alt: "Manucure Nude Mariée Blanche",
          caption: "Collection Mariée • Baby Boomer Blanc Pur",
        },
        {
          id: "gallery-4",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACL7zthcTWnQaTN1XW28bGNncfil47LmONrDsPYE5eAZm-rW9ihezoIHd-jcU68cBm6QpiS5HJuzf5ftvKChp5bV0P0M77Ff91t61VS_aqr3YjVTmvLAfXXXe5nynK068XY2Ug3oesgHaXmRTGOCxLUi1rqIFRwqCvvfStg7lnlMpvgnOG558RF5aHAPL7Y24Kx33EjzjvwoA_m7aG5YIXQJ3vViTIhyNq08CUQd4",
          alt: "Paillettes Shimmer & Bague Élégante",
          caption: "Poussière d'Étoiles & French Dégradée",
        },
        {
          id: "gallery-5",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbe_rixNMoqufJo-7O7HbCrc9HYpdn5dW_tXmNgWY8h4JkXbhNzG-ce-4iDrDjLOuNEzSpXHWLSY_PhuNjwjxWTZWF0-RKQETXowmrvMUWPgmxgfb6BiEfkdnLcyLINaQMpwC4FJjW_r5b7vrGaO31_dM3OgX0W5rz0R9Si8nAvDo6dOuR4W3VIBNSQxkb-uerB5XA-K3tnH4v4K-JtzZoyrBe4XqYUeJ_nPBYo8o",
          alt: "Design Multicolore & Peinture Abstraite",
          caption: "Nail Art Peint à Main Levée",
        },
        {
          id: "gallery-6",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAOU8EHTqkINeuXwNc_wAxeRlWBqTrGh4sc7m1vxjwjgnlzBb_xU8FLth-KyS3mH2ikicY_5Do-3STQ0Unkd-toZANlycHMMelU1e58mTNSPhA66Hb0utrnO4ibHfa6gvHdPk_Ycw93cXWxrhOaVRcZUFeb14L44qW7C6R1bgRs8lTpYTmskmItCRY-qoY-2TFkN6y-PTFyY_3K70a2tYu9W22J0gMD5At4TyThQQ",
          alt: "Soin Mains Velours & Ongles Rosés",
          caption: "Soin Rituel Velouté & Vernis Bio",
        },
      ],
      instagramCta: {
        label: "Voir Plus sur Instagram @Artelia.Daloa",
        href: "https://instagram.com",
      },
    },
    bannerCta: {
      polaroidCards: [
        {
          id: "fan-1",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqPeh6SZ9VQkM76wZ0wnzYYuTd0EXJpSHlseIZmCKhpB97CrDXYVRhgK0qmFZnbXsdh37btTVtUykV-80JuaWmdOw5X2bBQXRgvohp0U_NSR_hyvlpOGSwZCDn-286NMs1BZsef8ANcjOX82zJdq53Vclx3LPeSsMtGwJ9O--vJaDVlKHsxxzAmk9Cm60uMNoUj6-uCcs9RwOlugfL4RbrhLU5TeXehuxFevZI-xQ",
          alt: "Fleur et manucure",
          transformClass: "-rotate-12 translate-y-4",
        },
        {
          id: "fan-2",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi8quIkcJCqeE2vvAluoaCIkBm1Vt8b0Re2qSh7F4IFyzqX_8HkDQAu9AqUqd71brEkFuRMwumYD-QyzeCI19JLLwEkkF5bUrjVwWhNM8xx0DzhZsmPAqMLI8Vo5EnJZ0n8AygS-2eEK7uBMRPzXRcMOkMfUo1SPPP0PEirzhiXTExjZBe8l0Shh3AnVVBnV5dfkc_4GHl0J9931qcyjaagCR662u8_aSwBLNGPFE",
          alt: "Pose délicate mains",
          transformClass: "-rotate-6 translate-y-1",
        },
        {
          id: "fan-3",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtTmcu5FNVgOiUyNCn78jySGBOc-IPd5yd2Yu9BankbJNmmV8kbts3UXPnord7V0ynqf0SVOD_UIt1AUCBZWzSYg9Ld8E8XVbpCp0ZK8HVDGQXfMsjwGGT8eF8IWvs6cTLLDLLlGKTPb0hBWHh88rUI_BDwWtMiFbczgc4wyRm2Ar9toYKpmm_Dxhf0SnyCHqT2NZMv3Cp9vlROlxJqdlB8-JcQuttLE03lWRKAK4",
          alt: "Flacon et pose de vernis",
          transformClass: "-rotate-2 -translate-y-2",
        },
        {
          id: "fan-4",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAremhMMUpY6lukz8NMhTVJXiOdx-nUfJXCH7rIiLPN39r32F1n-uVr8Yr67XOm19gGSMD3c3K3KKpvR2wTadfJFwE9MwndWy3w35VkDP36UOUET8ljrueXOxvo9uMxb4ipbaQ9Eo3VO0W7ZSjpTX30MZEVhxTV7PyETjXpYpPip3DGYvZkN8FoSG87OBQzIFs3P5naX-m1yyMPcj7Ax1UEifVMdKASoluQlPai93Q",
          alt: "Mains soignées bijou",
          transformClass: "rotate-2 -translate-y-2",
        },
        {
          id: "fan-5",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGDXcyqYbIMp13R623yy5KuRZHw0lQCOBLtoGef83OjIOUR6c5nqe1t2CHDoI77j2aHRoEHuDM98p7X-1dP7CIje47wDS4AuE2ICxAgsZMhnoCAkF1t1ini8Py3UDbY32RW33D0pkKaV7jub7P_-tA1yydPEUHX-K7VxP3N3kRP81X0mAxHT4GxzK5pFCA28hO4P-U3S5lzxXSiz9Q0YYdGd6tLl8X9osGI7yPB1w",
          alt: "Détail or et beauté",
          transformClass: "rotate-6 translate-y-1",
        },
        {
          id: "fan-6",
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSyHHVOKEMiNzg3IKoDGn09DLn7Fu26Zebknrhyl37259LBrgG7qvDtuW3v3dLvMTHjc3yxTZo1Lfna9abI2P53pqyyXwlH2Ic_ndRHUbqbJK797MEziGWVwEwA67fsSFXo39dKcanxz3TAniFkUN8qMQwUu5Fl2cByk1FujGS6PoiMEfw7aZDoHz1t53J_3o8WwbnLFwt3TsfkeIAWegdJoJWHWSXAvm7LN0EMjM",
          alt: "Ongles pailletés",
          transformClass: "rotate-12 translate-y-4",
        },
      ],
      title: "Rejoignez l'Expérience Artélia",
      description:
        "Prenez rendez-vous dans notre havre de paix à Daloa. Nos créneaux privés sont ouverts du mardi au dimanche avec accueil champagne et douceurs ivoiriennes.",
      availabilityLabel: "Prochain créneau : Demain à 14h30",
      bookingCta: {
        label: "Prendre Rendez-vous en Ligne",
        href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20je%20souhaite%20réserver%20une%20séance%20manucure`,
      },
      paymentMethodsNote: "Paiements acceptés : Wave, Orange Money & Espèces",
    },
    footer: {
      brand: "Artélia",
      description:
        "Salon d'onglerie d'excellence & soins russes haut de gamme. Une adresse confidentielle dédiée aux mains d'exception.",
      addressLines: ["Daloa, Côte d'Ivoire"],
      hoursTitle: "Heures d'Ouverture",
      hours: [
        { days: "Mardi - Vendredi :", hours: "09h00 - 19h30" },
        { days: "Samedi :", hours: "09h00 - 20h00" },
        { days: "Dimanche (VIP) :", hours: "11h00 - 18h00" },
        { days: "Lundi :", hours: "Fermé", isClosed: true },
      ],
      navTitle: "Navigation",
      navLinks: [
        { label: "Accueil", href: "#accueil" },
        { label: "Carte des Soins & Tarifs", href: "#prestations" },
        { label: "Book Photos Manucure", href: "#galerie" },
        { label: "Protocole Médical de Stérilisation", href: "#atelier" },
      ],
      conciergeTitle: "Conciergerie Privée",
      conciergeDescription:
        "Pour des privatisations, mariages ou rendez-vous à domicile :",
      phoneLabel: "+225 07 00 00 00 00",
      phoneHref: "tel:+2250700000000",
      email: "contact@artelia-nails.ci",
      copyright: "© 2024 Artélia Nail's Beauty Daloa. Tous droits réservés.",
      legalLinks: [
        { label: "Mentions Légales", href: "#" },
        { label: "Confidentialité", href: "#" },
        { label: "CGV Soins", href: "#" },
      ],
    },
    concierge: {
      ariaLabel: "Contacter la conciergerie WhatsApp",
      label: "Concierge WhatsApp",
      href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20je%20souhaite%20réserver%20une%20séance%20manucure`,
    },
  };
}
