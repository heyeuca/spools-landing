export const SITE_URL = "https://spools.euca.co";
// The App Store listing, without a storefront so Apple picks the visitor's.
// If this is ever emptied, the page shows the "coming soon" note instead of
// the download button.
export const APP_STORE_URL = "https://apps.apple.com/app/id6761332667";
export const SUPPORT_EMAIL = "support+spools@euca.co";
export const MAKER_URL = "https://euca.co";
export const PUBLISHER = { name: "euca", url: MAKER_URL };

export type Lang = "en" | "ko" | "ja";
export type Page = "home" | "privacy";

export const LANGS: Lang[] = ["en", "ko", "ja"];

export const LANG_LABEL: Record<Lang, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
};

export const LANG_SHORT: Record<Lang, string> = {
  en: "EN",
  ko: "KO",
  ja: "JA",
};

export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  ko: "ko_KR",
  ja: "ja_JP",
};

export const FAQ_IDS = [
  "faq-what-is-spools",
  "faq-original-link",
  "faq-offline",
  "faq-backup-transfer",
  "faq-privacy-network",
  "faq-pricing",
  "faq-requirements",
] as const;

export type FaqId = (typeof FAQ_IDS)[number];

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

export interface FaqItem {
  id: FaqId;
  q: string;
  a: string;
}

export interface Content {
  /** One plain sentence saying what Spools is, for structured data and
   *  llms.txt. Descriptive rather than brand copy, unlike hero.subtitle. */
  summary: string;
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  nav: {
    mainLabel: string;
    langLabel: string;
    faq: string;
    privacy: string;
  };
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
  /** Rendered on the page and emitted as FAQPage JSON-LD from the same
   *  strings, so the two can't drift. Keep answers strictly aligned with
   *  what the app and privacy policy actually do. */
  faq: {
    heading: string;
    items: FaqItem[];
  };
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
    summary:
      "Spools is an independent iPhone app by euca for keeping a personal, on-device archive of Threads posts with their text, photos, videos, author attribution, and original links for offline reading.",
    meta: {
      title: "Spools — Keep the Threads posts you want to read again",
      description:
        "Spools saves Threads posts to a personal on-device archive on iPhone—with text, photos, videos, and original links. Read offline. No account, no tracking.",
      ogImageAlt: "The Spools mark, a looping white line on black.",
    },
    nav: {
      mainLabel: "Site navigation",
      langLabel: "Language",
      faq: "FAQ",
      privacy: "Privacy",
    },
    hero: {
      title: "Keep the Threads posts you want to read again.",
      subtitle:
        "Share a post to Spools and it's saved to your iPhone—with its text, photos, videos, and original link. A personal archive you can read later, offline.",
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
          title: "Threads, media, and links",
          body: "A thread is kept in order, along with its photos, videos, and the link back to the original post.",
        },
        {
          title: "Folders and search",
          body: "Sort posts into folders, and find one again by author, text or topic.",
        },
        {
          title: "Readable offline",
          body: "Everything stays in your personal archive on your iPhone, so saved posts open without a connection.",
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
    faq: {
      heading: "Questions",
      items: [
        {
          id: "faq-what-is-spools",
          q: "What is Spools?",
          a: "Spools is an independent iPhone app made by euca for keeping a personal archive of Threads posts you want to read again. Share a public post from Threads to Spools to save the thread in order along with its text, photos, videos, author attribution, and original link on your device.",
        },
        {
          id: "faq-original-link",
          q: "Does Spools keep the original Threads link and author?",
          a: "Yes. Every saved post preserves the author's name, handle, and link back to the original Threads post so you can return to the source anytime. Spools is designed as a personal reading archive on your iPhone, not for republishing or redistributing someone else's posts.",
        },
        {
          id: "faq-offline",
          q: "Can I read saved posts offline?",
          a: "Yes. Saved text, photos, videos, folders, and links are stored locally in the app on your iPhone, so your library opens without an internet connection. Because your copy lives on your device, posts you already saved stay readable in your personal library even if the original link later stops working.",
        },
        {
          id: "faq-backup-transfer",
          q: "How are saved posts backed up or moved to a new iPhone?",
          a: "Spools keeps your library, folders, and settings only in the app's storage on your iPhone—there is no Spools account or separate cloud sync. If you back up your iPhone to iCloud or a computer, this data may be included in that device backup (handled by Apple under its own terms) and restored when setting up a new iPhone. Deleting the app removes everything it stored on that device.",
        },
        {
          id: "faq-privacy-network",
          q: "What data does Spools collect, and when does it use the network?",
          a: "Spools collects no personal data, has no accounts or Threads sign-in, and includes no analytics, ads, or tracking. The app uses the network only when needed: loading a public post and its media directly from Threads on your device when you save one, downloading a small static settings file from spools.euca.co about once a day (containing nothing about you or your library) so saving keeps working if Threads changes, and checking a Spools Unlimited purchase with Apple.",
        },
        {
          id: "faq-pricing",
          q: "Is Spools free, and is there a subscription?",
          a: "Your first 30 saved posts are free. Spools Unlimited removes the limit with a single one-time In-App Purchase processed by Apple. There is no subscription.",
        },
        {
          id: "faq-requirements",
          q: "What devices and iOS versions does Spools support?",
          a: "Spools requires an iPhone running iOS 26 or later. It works with public Threads posts shared via the iOS share sheet and never asks for your Threads login or password.",
        },
      ],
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
    summary:
      "Spools는 euca가 만든 독립 iPhone 앱으로, 다시 읽고 싶은 Threads 게시물의 글, 사진, 동영상, 작성자 정보와 원본 링크를 기기 안의 개인 보관함에 저장해 오프라인에서도 읽을 수 있게 해줍니다.",
    meta: {
      title: "Spools — 다시 읽고 싶은 Threads 게시물을 간직하세요",
      description:
        "Spools는 Threads 게시물을 iPhone에 보관하는 개인용 아카이브 앱입니다. 글, 사진, 동영상과 원본 링크를 함께 저장해 오프라인에서도 다시 읽을 수 있어요. 계정도 추적도 없어요.",
      ogImageAlt: "검은 바탕 위의 흰 고리 모양 Spools 마크.",
    },
    nav: {
      mainLabel: "사이트 탐색",
      langLabel: "언어",
      faq: "FAQ",
      privacy: "개인정보",
    },
    hero: {
      title: "다시 읽고 싶은 Threads 게시물을 간직하세요.",
      subtitle:
        "게시물을 Spools로 공유하면 글, 사진, 동영상과 원본 링크가 iPhone에 저장돼요. 오프라인에서도 다시 읽을 수 있는 나만의 보관함이에요.",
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
          title: "스레드, 미디어, 원본 링크",
          body: "이어지는 글을 순서 그대로, 사진과 동영상, 원본 게시물 링크까지 함께 저장해요.",
        },
        {
          title: "폴더와 검색",
          body: "폴더로 나눠 두고, 작성자·본문·주제로 다시 찾아요.",
        },
        {
          title: "오프라인에서도 읽기",
          body: "모두 내 iPhone의 개인 보관함에 저장되므로 연결이 없어도 언제든 열려요.",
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
    faq: {
      heading: "자주 묻는 질문",
      items: [
        {
          id: "faq-what-is-spools",
          q: "Spools는 어떤 앱인가요?",
          a: "Spools는 다시 읽고 싶은 Threads 게시물을 내 iPhone에 개인 보관함으로 모아 두는 euca의 독립 앱이에요. Threads의 공개 게시물을 Spools로 공유하면 이어지는 글의 순서와 본문, 사진, 동영상, 작성자 정보, 원본 링크를 기기에 함께 저장해요.",
        },
        {
          id: "faq-original-link",
          q: "원본 Threads 링크와 작성자 정보도 함께 남나요?",
          a: "네. 저장한 게시물마다 작성자 이름과 아이디, 원본 Threads 게시물로 돌아가는 링크를 함께 보관해요. Spools는 다른 사람의 글을 다시 올리거나 외부에 퍼뜨리는 도구가 아니라, 내 iPhone에서 편하게 다시 읽기 위한 개인 아카이브로 만들었어요.",
        },
        {
          id: "faq-offline",
          q: "오프라인에서도 저장한 게시물을 읽을 수 있나요?",
          a: "네. 저장한 본문과 사진, 동영상, 폴더, 링크가 모두 iPhone의 앱 저장 공간에 보관되므로 인터넷 연결이 없어도 바로 열려요. 내 기기에 사본을 보관해 두기 때문에, 나중에 원본 링크가 열리지 않더라도 이미 저장해 둔 글은 개인 보관함에서 계속 읽을 수 있어요.",
        },
        {
          id: "faq-backup-transfer",
          q: "저장한 게시물은 어떻게 백업하거나 새 iPhone으로 옮기나요?",
          a: "Spools는 별도의 계정이나 자체 클라우드 동기화 없이 보관함, 폴더, 설정을 iPhone의 앱 저장 공간에만 보관해요. iPhone을 iCloud나 컴퓨터에 백업하면 이 데이터가 기기 백업에 포함될 수 있고(Apple 약관에 따라 처리됨), 새 iPhone으로 복원할 때 함께 옮겨질 수 있어요. 앱을 삭제하면 해당 기기에 저장된 모든 데이터가 지워져요.",
        },
        {
          id: "faq-privacy-network",
          q: "어떤 정보를 수집하나요? 네트워크는 언제 사용하나요?",
          a: "Spools는 개인정보를 수집하지 않으며, 계정, Threads 로그인, 분석 도구, 광고, 추적이 없어요. 네트워크는 꼭 필요한 경우에만 사용해요. 게시물을 저장할 때 기기에서 Threads의 공개 페이지와 미디어를 직접 불러오고, Threads가 바뀌어도 저장이 유지되도록 하루에 한 번쯤 spools.euca.co에서 작은 정적 설정 파일(이용자나 보관함 정보는 전혀 담기지 않음)을 확인하며, Spools Unlimited 구매 여부를 Apple에 확인해요.",
        },
        {
          id: "faq-pricing",
          q: "무료로 쓸 수 있나요? 구독 결제가 있나요?",
          a: "처음 저장하는 30개까지는 무료예요. Spools Unlimited를 Apple 앱 내 구입으로 한 번만 구매하면 저장 개수 제한이 사라져요. 정기 구독은 없어요.",
        },
        {
          id: "faq-requirements",
          q: "어떤 기기와 iOS 버전을 지원하나요?",
          a: "iOS 26 이상이 설치된 iPhone에서 사용할 수 있어요. Threads 앱의 iOS 공유 시트로 공개 게시물을 저장하는 방식이라 Threads 계정 로그인이나 비밀번호가 필요 없어요.",
        },
      ],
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
    summary:
      "Spoolsはeucaが開発した独立のiPhoneアプリです。また読みたいThreadsの投稿を、テキスト・写真・動画・投稿者情報・元のリンクと一緒にiPhone上の個人アーカイブとして保存し、オフラインで読み返せます。",
    meta: {
      title: "Spools — また読みたいThreadsの投稿を、手元に残す",
      description:
        "SpoolsはThreadsの投稿をiPhoneに残す個人用アーカイブアプリです。テキスト・写真・動画と元のリンクを一緒に保存し、オフラインでも読み返せます。アカウントもトラッキングもありません。",
      ogImageAlt: "黒地に白いループを描いたSpoolsのマーク。",
    },
    nav: {
      mainLabel: "サイトナビゲーション",
      langLabel: "言語",
      faq: "FAQ",
      privacy: "プライバシー",
    },
    hero: {
      // U+200B marks the allowed phrase breaks (see .hero h1:lang(ja)).
      title: "また読みたい\u200BThreadsの投稿を、\u200B手元に残す。",
      subtitle:
        "投稿をSpoolsに共有すると、テキスト・写真・動画と元のリンクがiPhoneに保存されます。オフラインでも読み返せる個人アーカイブです。",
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
          title: "スレッド、メディア、元のリンク",
          body: "続きの投稿を順番どおりに、写真や動画、元の投稿へのリンクも一緒に保存します。",
        },
        {
          title: "フォルダと検索",
          body: "フォルダに分けて整理し、投稿者・本文・トピックで探せます。",
        },
        {
          title: "オフラインでも読める",
          body: "すべてiPhone上の個人アーカイブに保存されるため、通信がなくても開けます。",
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
    faq: {
      heading: "よくある質問",
      items: [
        {
          id: "faq-what-is-spools",
          q: "Spoolsとはどんなアプリですか？",
          a: "Spoolsは、また読みたいThreadsの投稿をiPhone上に残しておける、euca開発の独立した個人アーカイブアプリです。Threadsの公開投稿をSpoolsに共有すると、スレッドの順番どおりに本文・写真・動画・投稿者情報・元のリンクを端末に保存します。",
        },
        {
          id: "faq-original-link",
          q: "元のThreadsのリンクや投稿者情報も残りますか？",
          a: "はい。保存した投稿には投稿者の名前・ユーザーネームと元のThreads投稿へのリンクが一緒に残るため、いつでも元の投稿へ戻れます。Spoolsは他者の投稿を再公開・再配布するためではなく、ご自身のiPhoneで読み返すための個人用アーカイブとして設計されています。",
        },
        {
          id: "faq-offline",
          q: "保存した投稿はオフラインでも読めますか？",
          a: "はい。保存した本文、写真、動画、フォルダ、リンクはすべてiPhone内のアプリ領域に保管されるため、通信環境がなくても開けます。手元の端末に控えを残す仕組みなので、元のリンクが後から開けなくなっても、すでに保存した投稿は個人のライブラリで読み返せます。",
        },
        {
          id: "faq-backup-transfer",
          q: "保存した投稿のバックアップや、新しいiPhoneへの移行はどうなりますか？",
          a: "Spoolsにアカウントや独自のクラウド同期はなく、ライブラリ・フォルダ・設定はiPhoneのアプリ領域にのみ保存されます。iPhoneをiCloudやコンピュータにバックアップすると、そのデータもバックアップに含まれることがあり（Appleの規約に基づいて取り扱われます）、新しいiPhoneへの復元時に引き継げる場合があります。アプリを削除すると、その端末に保存されていたデータはすべて削除されます。",
        },
        {
          id: "faq-privacy-network",
          q: "どんなデータを収集しますか？通信はいつ行われますか？",
          a: "Spoolsは個人情報を収集せず、アカウントやThreadsへのログイン、解析・広告・トラッキングもありません。通信が行われるのは必要な場面だけです。投稿を保存するときに端末からThreadsの公開ページとメディアを直接読み込む通信、Threadsの変更に対応するため1日に1回ほどspools.euca.coから小さな静的設定ファイル（利用者やライブラリに関する情報は含まれません）を取得する通信、そしてSpools Unlimitedの購入有無をAppleに確認する通信のみです。",
        },
        {
          id: "faq-pricing",
          q: "無料で使えますか？サブスクリプションはありますか？",
          a: "最初に保存する30件までは無料です。Spools UnlimitedをAppleのアプリ内課金で一度購入すると、保存件数の上限がなくなります。サブスクリプションはありません。",
        },
        {
          id: "faq-requirements",
          q: "対応している端末とiOSのバージョンは？",
          a: "iOS 26以降を搭載したiPhoneに対応しています。Threadsアプリの共有シートから公開投稿を保存するため、Threadsのログインやパスワード入力は不要です。",
        },
      ],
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
