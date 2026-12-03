import { WHATSAPP_BASE } from "@/services/site/site.service";

export interface GalerieLookItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
}

export interface GaleriePageData {
  hero: {
    eyebrow: string;
    title: string;
    italicAccent: string;
    description: string;
    scrollHint: string;
  };
  looks: GalerieLookItem[];
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
}

export function getGaleriePageData(): GaleriePageData {
  return {
    hero: {
      eyebrow: "Le Portfolio Artélia • Daloa",
      title: "Galerie de ",
      italicAccent: "Créations",
      description:
        "Faites défiler pour découvrir nos 12 créations signatures — chaque pose est pensée comme une pièce haute couture.",
      scrollHint: "Défiler pour explorer",
    },
    looks: [
      {
        id: "look-01",
        indexLabel: "01",
        title: "Nail Art Calligraphie",
        category: "Édition Signature",
        description:
          "Lettres délicates peintes à main levée sur base rouge bordeaux profond et finition brillance miroir.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWuA-hM4LUeuHjMfy0caU-Zbt8vpPYPPOdr_qeb3s-E9nSh5wgkfWGdGqs9SIecUyxBYVOUJjUeEXRt0kZEN4fH79wXbPXlw1PRtMmlkbOIMNpU6JSv8XRVHO8uKOeG69UttxKflkYZcAT6UKCqJQu1KOu223QYRsQBsywkBMMODQjGgxbW8jBw-jJMv70mCcb8HqLOHkD5J2YGWIceNlNWmgzlqwtB3N6r4xprlY",
        alt: "Nail Art Love Rouge Bordeaux",
      },
      {
        id: "look-02",
        indexLabel: "02",
        title: "Pastel Glacé & Carré Soft",
        category: "Minimalisme Chic",
        description:
          "Un bleu ciel lacté ultra-pur sublimé par un limage carré doux et des cuticules nettes.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDUH4X6Jraz_rdB0J4SmFwlD9PNR5AzQHBCNwssd0sPT7-f1GKB9DDfgWINKvJgR0NTne6IgJPLzehUcFPZWhvnl6Llg1eI8C5pQx6JNAmCVvKvm4S8gbh7cXDNnKk01xkTsjriUwuz_jR4S2HRNvsZZ0p87H0aLUE-KD-dNBM_ynKq5GuD6zGJyoI4NBrbYaPuBUSlSJw44-fMadLbJFYFDm0Kugc75WBGrOQ6cg",
        alt: "Manucure Bleu Ciel Miroir",
      },
      {
        id: "look-03",
        indexLabel: "03",
        title: "Collection Mariée",
        category: "Cérémonie & Prestige",
        description:
          "Baby boomer blanc pur sur amande sculptée, pensé pour illuminer vos plus beaux moments à Daloa.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_tXXv8ak3Z9WaKwMvAk5FNIStlX3aKr9X0Kn_Jw1W-Qqdp84CVzM8a37gcRl1CiBqdEIGt0B091URiil9KZ3ZZLZ5mGHjAK5Fpd1_iA6IU5qixBhFfTrY2ssysKqp8eZLs81f-3bPofZJRT8zBlERoJYJCFc1Xjgl1BZWTHxOc7NWPJIEkYBO3QFcbFoZL278CbZLjaAGH7wF5k3oFZnb0kTVR9QM6PXd5LdDKvY",
        alt: "Manucure Nude Mariée Blanche",
      },
      {
        id: "look-04",
        indexLabel: "04",
        title: "Poussière d'Étoiles",
        category: "French Dégradée",
        description:
          "Dégradé irisé aux reflets argentés et voile rose translucide pour une élégance lumineuse.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACL7zthcTWnQaTN1XW28bGNncfil47LmONrDsPYE5eAZm-rW9ihezoIHd-jcU68cBm6QpiS5HJuzf5ftvKChp5bV0P0M77Ff91t61VS_aqr3YjVTmvLAfXXXe5nynK068XY2Ug3oesgHaXmRTGOCxLUi1rqIFRwqCvvfStg7lnlMpvgnOG558RF5aHAPL7Y24Kx33EjzjvwoA_m7aG5YIXQJ3vViTIhyNq08CUQd4",
        alt: "Paillettes Shimmer & Bague Élégante",
      },
      {
        id: "look-05",
        indexLabel: "05",
        title: "Abstrait Peint à Main Levée",
        category: "Art Contemporain",
        description:
          "Touche picturale audacieuse aux pigments précieux, réalisée au pinceau fin sur base naturelle.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbe_rixNMoqufJo-7O7HbCrc9HYpdn5dW_tXmNgWY8h4JkXbhNzG-ce-4iDrDjLOuNEzSpXHWLSY_PhuNjwjxWTZWF0-RKQETXowmrvMUWPgmxgfb6BiEfkdnLcyLINaQMpwC4FJjW_r5b7vrGaO31_dM3OgX0W5rz0R9Si8nAvDo6dOuR4W3VIBNSQxkb-uerB5XA-K3tnH4v4K-JtzZoyrBe4XqYUeJ_nPBYo8o",
        alt: "Design Multicolore & Peinture Abstraite",
      },
      {
        id: "look-06",
        indexLabel: "06",
        title: "Soin Rituel Velouté",
        category: "Beauté Naturelle",
        description:
          "Ongles naturels fortifiés au gainage kératine, finis d’un voile rosé bio haute brillance.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAOU8EHTqkINeuXwNc_wAxeRlWBqTrGh4sc7m1vxjwjgnlzBb_xU8FLth-KyS3mH2ikicY_5Do-3STQ0Unkd-toZANlycHMMelU1e58mTNSPhA66Hb0utrnO4ibHfa6gvHdPk_Ycw93cXWxrhOaVRcZUFeb14L44qW7C6R1bgRs8lTpYTmskmItCRY-qoY-2TFkN6y-PTFyY_3K70a2tYu9W22J0gMD5At4TyThQQ",
        alt: "Soin Mains Velours & Ongles Rosés",
      },
      {
        id: "look-07",
        indexLabel: "07",
        title: "Éclat Floral d'Atelier",
        category: "Lookbook Artélia",
        description:
          "Harmonie florale douce et courbes sculptées à la main pour une féminité intemporelle.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqPeh6SZ9VQkM76wZ0wnzYYuTd0EXJpSHlseIZmCKhpB97CrDXYVRhgK0qmFZnbXsdh37btTVtUykV-80JuaWmdOw5X2bBQXRgvohp0U_NSR_hyvlpOGSwZCDn-286NMs1BZsef8ANcjOX82zJdq53Vclx3LPeSsMtGwJ9O--vJaDVlKHsxxzAmk9Cm60uMNoUj6-uCcs9RwOlugfL4RbrhLU5TeXehuxFevZI-xQ",
        alt: "Fleur et manucure",
      },
      {
        id: "look-08",
        indexLabel: "08",
        title: "Nude Poudré Satin",
        category: "Lookbook Artélia",
        description:
          "Teinte rose thé délicate et structure fine sous cuticule pour une tenue impeccable.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi8quIkcJCqeE2vvAluoaCIkBm1Vt8b0Re2qSh7F4IFyzqX_8HkDQAu9AqUqd71brEkFuRMwumYD-QyzeCI19JLLwEkkF5bUrjVwWhNM8xx0DzhZsmPAqMLI8Vo5EnJZ0n8AygS-2eEK7uBMRPzXRcMOkMfUo1SPPP0PEirzhiXTExjZBe8l0Shh3AnVVBnV5dfkc_4GHl0J9931qcyjaagCR662u8_aSwBLNGPFE",
        alt: "Pose délicate mains",
      },
      {
        id: "look-09",
        indexLabel: "09",
        title: "Vernis 10-Free & Brillance",
        category: "Formule Végane",
        description:
          "Pigments purs sans ingrédients agressifs, pour préserver la santé de l’ongle naturel.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtTmcu5FNVgOiUyNCn78jySGBOc-IPd5yd2Yu9BankbJNmmV8kbts3UXPnord7V0ynqf0SVOD_UIt1AUCBZWzSYg9Ld8E8XVbpCp0ZK8HVDGQXfMsjwGGT8eF8IWvs6cTLLDLLlGKTPb0hBWHh88rUI_BDwWtMiFbczgc4wyRm2Ar9toYKpmm_Dxhf0SnyCHqT2NZMv3Cp9vlROlxJqdlB8-JcQuttLE03lWRKAK4",
        alt: "Flacon et pose de vernis",
      },
      {
        id: "look-10",
        indexLabel: "10",
        title: "Mains Bijoux",
        category: "Haute Couture",
        description:
          "Détails dorés subtils et finition soyeuse pensée pour accompagner vos parures.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAremhMMUpY6lukz8NMhTVJXiOdx-nUfJXCH7rIiLPN39r32F1n-uVr8Yr67XOm19gGSMD3c3K3KKpvR2wTadfJFwE9MwndWy3w35VkDP36UOUET8ljrueXOxvo9uMxb4ipbaQ9Eo3VO0W7ZSjpTX30MZEVhxTV7PyETjXpYpPip3DGYvZkN8FoSG87OBQzIFs3P5naX-m1yyMPcj7Ax1UEifVMdKASoluQlPai93Q",
        alt: "Mains soignées bijou",
      },
      {
        id: "look-11",
        indexLabel: "11",
        title: "Feuille d'Or & Lumière",
        category: "Édition Prestige",
        description:
          "Incrustations d’or fin scellées sous gel transparent pour un éclat précieux.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGDXcyqYbIMp13R623yy5KuRZHw0lQCOBLtoGef83OjIOUR6c5nqe1t2CHDoI77j2aHRoEHuDM98p7X-1dP7CIje47wDS4AuE2ICxAgsZMhnoCAkF1t1ini8Py3UDbY32RW33D0pkKaV7jub7P_-tA1yydPEUHX-K7VxP3N3kRP81X0mAxHT4GxzK5pFCA28hO4P-U3S5lzxXSiz9Q0YYdGd6tLl8X9osGI7yPB1w",
        alt: "Détail or et beauté",
      },
      {
        id: "look-12",
        indexLabel: "12",
        title: "Glazed Pailleté",
        category: "Tendance",
        description:
          "Finition nacrée scintillante façon reflet de perle sur longueur amande.",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSyHHVOKEMiNzg3IKoDGn09DLn7Fu26Zebknrhyl37259LBrgG7qvDtuW3v3dLvMTHjc3yxTZo1Lfna9abI2P53pqyyXwlH2Ic_ndRHUbqbJK797MEziGWVwEwA67fsSFXo39dKcanxz3TAniFkUN8qMQwUu5Fl2cByk1FujGS6PoiMEfw7aZDoHz1t53J_3o8WwbnLFwt3TsfkeIAWegdJoJWHWSXAvm7LN0EMjM",
        alt: "Ongles pailletés",
      },
    ],
    ctaBanner: {
      eyebrow: "Atelier Privé • Daloa",
      title: "Un Look Vous Inspire ?",
      description:
        "Partagez votre création préférée avec nos Nail Artists et réservez votre séance sur-mesure à Daloa.",
      primaryCta: {
        label: "Réserver sur WhatsApp",
        href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20j'ai%20repéré%20une%20création%20dans%20la%20galerie%20et%20je%20souhaite%20réserver`,
      },
      secondaryCta: {
        label: "Voir Nos Prestations",
        href: "/#prestations",
      },
    },
  };
}
