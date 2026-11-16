export const SITE_URL = "https://spools.euca.co";
// The App Store listing, without a storefront so Apple picks the visitor's.
// If this is ever emptied, the page shows the "coming soon" note instead of
// the download button.
export const APP_STORE_URL = "https://apps.apple.com/app/id6761332667";
export const SUPPORT_EMAIL = "support+spools@euca.co";
export const MAKER_URL = "https://euca.co";

export type Lang = "en" | "ko" | "ja";
export type Page = "home" | "privacy";

export const LANGS: Lang[] = ["en", "ko", "ja"];

export const LANG_LABEL: Record<Lang, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
};

export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  ko: "ko_KR",
  ja: "ja_JP",
};

/** Path of a page in a language (trailingSlash-consistent). */
export function pathFor(lang: Lang, page: Page = "home"): string {
  const base = lang === "en" ? "/" : `/${lang}/`;
  return page === "privacy" ? `${base}privacy/` : base;
}

export interface Post {
  /** Illustration in public/preview/. */
  avatar: string;
  handle: string;
  time: string;
  text: string;
  /** Illustration in public/preview/, shown under the text. */
  photo?: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { privacy: string };
  hero: {
    title: string;
    subtitle: string;
    appStore: string;
    soon: string;
    fineprint: string;
  };
  phone: {
    ariaLabel: string;
    search: string;
    posts: Post[];
  };
  features: {
    heading: string;
    items: { title: string; body: string }[];
  };
  pricing: { heading: string; body: string };
  privacy: { heading: string; items: string[]; link: string };
  outro: { line: string };
  footer: {
    disclaimer: string;
    privacy: string;
    support: string;
    madeBy: string;
  };
  notFound: string;
}

export const content: Record<Lang, Content> = {
  en: {
    meta: {
      title: "Spools — Keep the Threads posts you want to read again",
      description:
        "Share a Threads post to Spools and it's saved on your iPhone with its text, photos and videos. Read it later, offline. No account, no tracking.",
    },
    nav: { privacy: "Privacy" },
    hero: {
      title: "Keep the Threads posts you want to read again.",
      subtitle:
        "Share a post to Spools and it's saved on your iPhone, with its text, photos and videos. Read it later, offline, even if the original is gone.",
      appStore: "Download on the App Store",
      soon: "Coming soon to the App Store",
      fineprint: "iPhone · iOS 26 or later",
    },
    phone: {
      ariaLabel:
        "The Spools library: a search field above three saved posts, one with a photo of a bowl of ramen",
      search: "Author, text, or topic",
      posts: [
        {
          avatar: "/preview/avatar-cat.svg",
          handle: "sleepy.dev",
          time: "2h",
          text: "I've saved 400 posts to read later. Later has not arrived yet.",
        },
        {
          avatar: "/preview/avatar-noodle.svg",
          handle: "noodle.diary",
          time: "1d",
          text: "They said the wait was 40 minutes. I waited 55. No regrets. I finished the broth too.",
          photo: "/preview/ramen.svg",
        },
        {
          avatar: "/preview/avatar-plant.svg",
          handle: "plantdad",
          time: "3d",
          text: "My monstera grew a new leaf. I told more people than when I got promoted.",
        },
      ],
    },
    features: {
      heading: "What it does",
      items: [
        {
          title: "Save from the share sheet",
          body: "In Threads, tap Share and pick Spools. That's the whole step.",
        },
        {
          title: "Whole threads, with media",
          body: "A thread is kept as a thread, in order, along with its photos and videos.",
        },
        {
          title: "Folders and search",
          body: "Sort posts into folders, and find one again by author, text or topic.",
        },
        {
          title: "Readable offline",
          body: "Everything is stored on your iPhone, so saved posts open without a connection.",
        },
      ],
    },
    pricing: {
      heading: "Free to start. One purchase to keep going.",
      body: "Your first 30 saved posts are free. Spools Unlimited removes the limit with a single purchase. No subscription.",
    },
    privacy: {
      heading: "Your library stays yours.",
      items: [
        "No account and no sign-in.",
        "No analytics, ads or tracking.",
        "Saved posts stay on your iPhone, not on our servers.",
      ],
      link: "Read the privacy policy",
    },
    outro: { line: "Save it before it scrolls away." },
    footer: {
      disclaimer:
        "Spools is an independent app. It is not affiliated with, endorsed by or sponsored by Meta or Threads.",
      privacy: "Privacy Policy",
      support: "Support",
      madeBy: "Made by euca",
    },
    notFound: "Page not found.",
  },

  ko: {
    meta: {
      title: "Spools — 다시 읽고 싶은 Threads 게시물을 간직하세요",
      description:
        "Threads 게시물을 Spools로 공유하면 글, 사진, 동영상까지 iPhone에 저장돼요. 오프라인에서도 다시 읽을 수 있어요. 계정도 추적도 없어요.",
    },
    nav: { privacy: "개인정보" },
    hero: {
      title: "다시 읽고 싶은 Threads 게시물을 간직하세요.",
      subtitle:
        "게시물을 Spools로 공유하면 글, 사진, 동영상까지 iPhone에 저장돼요. 오프라인에서도, 원본이 사라진 뒤에도 다시 읽을 수 있어요.",
      appStore: "App Store에서 다운로드",
      soon: "App Store 출시 예정",
      fineprint: "iPhone · iOS 26 이상",
    },
    phone: {
      ariaLabel:
        "Spools 보관함: 검색 필드 아래에 저장한 게시물 세 개가 있고, 그중 하나에는 라멘 사진이 있음",
      search: "작성자, 본문 또는 주제",
      posts: [
        {
          avatar: "/preview/avatar-cat.svg",
          handle: "sleepy.dev",
          time: "2시간",
          text: "‘나중에 읽기’로 저장한 글이 400개. 나중은 아직 오지 않았다.",
        },
        {
          avatar: "/preview/avatar-noodle.svg",
          handle: "noodle.diary",
          time: "1일",
          text: "웨이팅 40분이라더니 55분 기다렸다. 후회는 없다. 국물까지 다 마셨다.",
          photo: "/preview/ramen.svg",
        },
        {
          avatar: "/preview/avatar-plant.svg",
          handle: "plantdad",
          time: "3일",
          text: "몬스테라에 새 잎이 났다. 승진했을 때보다 더 많은 사람에게 알렸다.",
        },
      ],
    },
    features: {
      heading: "이런 걸 해요",
      items: [
        {
          title: "공유 시트에서 바로 저장",
          body: "Threads에서 공유를 누르고 Spools를 고르면 끝이에요.",
        },
        {
          title: "스레드 전체를 미디어와 함께",
          body: "이어지는 글은 순서 그대로, 사진과 동영상도 함께 저장해요.",
        },
        {
          title: "폴더와 검색",
          body: "폴더로 나눠 두고, 작성자·본문·주제로 다시 찾아요.",
        },
        {
          title: "오프라인에서도 읽기",
          body: "모두 iPhone에 저장되므로 연결이 없어도 열려요.",
        },
      ],
    },
    pricing: {
      heading: "무료로 시작하고, 한 번 구매로 계속.",
      body: "처음 저장한 30개까지는 무료예요. Spools Unlimited를 한 번 구매하면 제한이 사라져요. 구독은 없어요.",
    },
    privacy: {
      heading: "보관함은 온전히 내 것.",
      items: [
        "계정도 로그인도 없어요.",
        "분석, 광고, 추적이 없어요.",
        "저장한 게시물은 서버가 아니라 내 iPhone에만 있어요.",
      ],
      link: "개인정보 처리방침 읽기",
    },
    outro: { line: "흘러가 버리기 전에 저장하세요." },
    footer: {
      disclaimer:
        "Spools는 독립적으로 만든 앱이며, Meta 및 Threads와 제휴 관계가 없고 후원이나 보증을 받지 않습니다.",
      privacy: "개인정보 처리방침",
      support: "지원",
      madeBy: "만든 곳 euca",
    },
    notFound: "페이지를 찾을 수 없어요.",
  },

  ja: {
    meta: {
      title: "Spools — また読みたいThreadsの投稿を、手元に残す",
      description:
        "Threadsの投稿をSpoolsに共有すると、テキストも写真も動画もiPhoneに保存されます。オフラインでも読み返せます。アカウントもトラッキングもありません。",
    },
    nav: { privacy: "プライバシー" },
    hero: {
      // U+200B marks the allowed phrase breaks (see .hero h1:lang(ja)).
      title: "また読みたい​Threadsの投稿を、​手元に残す。",
      subtitle:
        "投稿をSpoolsに共有すると、テキストも写真も動画もiPhoneに保存されます。オフラインでも、元の投稿が消えたあとでも読み返せます。",
      appStore: "App Storeからダウンロード",
      soon: "App Storeで近日公開",
      fineprint: "iPhone · iOS 26以降",
    },
    phone: {
      ariaLabel:
        "Spoolsのライブラリ：検索フィールドの下に保存した投稿が3件あり、1件にはラーメンの写真が付いている",
      search: "投稿者、本文、トピック",
      posts: [
        {
          avatar: "/preview/avatar-cat.svg",
          handle: "sleepy.dev",
          time: "2時間",
          text: "「あとで読む」に保存した投稿が400件。「あとで」はまだ来ていない。",
        },
        {
          avatar: "/preview/avatar-noodle.svg",
          handle: "noodle.diary",
          time: "1日",
          text: "待ち時間40分と聞いて、55分待った。後悔はない。スープまで飲み干した。",
          photo: "/preview/ramen.svg",
        },
        {
          avatar: "/preview/avatar-plant.svg",
          handle: "plantdad",
          time: "3日",
          text: "モンステラに新しい葉が出た。昇進したときより多くの人に報告した。",
        },
      ],
    },
    features: {
      heading: "できること",
      items: [
        {
          title: "共有シートから保存",
          body: "Threadsで共有をタップして、Spoolsを選ぶだけです。",
        },
        {
          title: "スレッドをまるごと、メディアも一緒に",
          body: "続きの投稿は順番どおりに、写真や動画と一緒に保存します。",
        },
        {
          title: "フォルダと検索",
          body: "フォルダに分けて整理し、投稿者・本文・トピックで探せます。",
        },
        {
          title: "オフラインでも読める",
          body: "すべてiPhoneに保存されるので、通信がなくても開けます。",
        },
      ],
    },
    pricing: {
      heading: "無料で始めて、一度の購入でずっと。",
      body: "最初に保存した30件までは無料です。Spools Unlimitedを一度購入すると上限がなくなります。サブスクリプションはありません。",
    },
    privacy: {
      heading: "ライブラリは、あなただけのもの。",
      items: [
        "アカウントもログインも不要です。",
        "解析・広告・トラッキングはありません。",
        "保存した投稿はサーバーではなく、あなたのiPhoneにだけ残ります。",
      ],
      link: "プライバシーポリシーを読む",
    },
    outro: { line: "流れていってしまう前に、保存を。" },
    footer: {
      disclaimer:
        "Spoolsは独立して開発されたアプリであり、MetaおよびThreadsとの提携・承認・後援関係はありません。",
      privacy: "プライバシーポリシー",
      support: "サポート",
      madeBy: "制作 euca",
    },
    notFound: "ページが見つかりません。",
  },
};
