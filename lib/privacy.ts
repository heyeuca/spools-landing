import type { Lang } from "@/lib/content";

// The policy describes what the app actually does. When the app's data
// handling changes (a server, analytics, sync, sign-in), update all three
// languages and EFFECTIVE_DATE together.
export const EFFECTIVE_DATE = "2026-12-11";

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface Policy {
  meta: { title: string; description: string };
  title: string;
  /** Shown before the formatted effective date. */
  effectiveLabel: string;
  effectiveDate: string;
  intro: string[];
  sections: PolicySection[];
  /** Sentence before the support address in the last section. */
  contact: { heading: string; body: string };
  back: string;
}

export const policy: Record<Lang, Policy> = {
  en: {
    meta: {
      title: "Privacy Policy — Spools",
      description:
        "Spools collects no personal data. Saved posts stay on your iPhone. No account, no analytics, no tracking.",
    },
    title: "Privacy Policy",
    effectiveLabel: "Effective",
    effectiveDate: "December 11, 2026",
    intro: [
      "Spools is an iPhone app made by euca that saves Threads posts to your device. This policy explains what happens to your information when you use the app and this website.",
      "The short version: Spools doesn't collect personal data.",
    ],
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "Nothing. Spools has no accounts, no analytics, no advertising and no tracking. We don't run a server that receives what you save, so we can't see your library.",
          "About once a day the app downloads a small settings file from this website, so that saving keeps working when Threads changes. The request carries nothing about you or what you save. Like any request, it reaches our hosting provider from your IP address.",
        ],
      },
      {
        heading: "What stays on your iPhone",
        paragraphs: [
          "The posts you save (their text, the author's name and handle, photos, videos and the link), your folders and your settings are stored only in the app's storage on your device.",
          "If you back up your iPhone to iCloud or to a computer, this data may be included in that backup, which Apple handles under its own terms.",
          "You can delete saved posts in the app at any time. Deleting the app removes everything it stored.",
        ],
      },
      {
        heading: "Connections to Threads",
        paragraphs: [
          "When you save a post, Spools loads that post's public page and its media directly from Threads, a service operated by Meta, on your device, much as a web browser would. Meta receives the technical information any such request carries, such as your IP address, and handles it under its own privacy policy.",
          "Spools doesn't sign in to your Threads account and never asks for your password.",
        ],
      },
      {
        heading: "Purchases",
        paragraphs: [
          "Spools Unlimited is sold through Apple's In-App Purchase. Apple processes the payment. We don't receive your name, your payment details or your Apple Account. The app only asks Apple whether the purchase exists.",
        ],
      },
      {
        heading: "When you contact us",
        paragraphs: [
          "If you email us, we receive your email address and whatever you write. We use it only to reply to you, we don't share it, and we delete it when it's no longer needed.",
        ],
      },
      {
        heading: "This website",
        paragraphs: [
          "This site uses no cookies and no analytics. If you choose a language, that choice is remembered in your browser. Our hosting provider may keep standard server logs, such as IP address and time of request, to operate and secure the service.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Spools isn't directed at children under 13, and it collects no data from them, as it collects none from anyone.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If this policy changes, we'll update this page and the date at the top.",
        ],
      },
    ],
    contact: {
      heading: "Contact",
      body: "Questions about this policy can be sent to",
    },
    back: "Back to Spools",
  },

  ko: {
    meta: {
      title: "개인정보 처리방침 — Spools",
      description:
        "Spools는 개인정보를 수집하지 않습니다. 저장한 게시물은 iPhone에만 남습니다. 계정, 분석, 추적이 없습니다.",
    },
    title: "개인정보 처리방침",
    effectiveLabel: "시행일",
    effectiveDate: "2026년 12월 11일",
    intro: [
      "Spools는 euca가 만든 iPhone 앱으로, Threads 게시물을 기기에 저장합니다. 이 방침은 앱과 이 웹사이트를 이용할 때 정보가 어떻게 다뤄지는지 설명합니다.",
      "요약하면, Spools는 개인정보를 수집하지 않습니다.",
    ],
    sections: [
      {
        heading: "수집하는 정보",
        paragraphs: [
          "없습니다. Spools에는 계정, 분석 도구, 광고, 추적이 없습니다. 저장한 내용을 받는 서버를 운영하지 않으므로 저희는 보관함을 볼 수 없습니다.",
          "앱은 Threads가 바뀌어도 저장이 계속되도록 하루에 한 번쯤 이 웹사이트에서 작은 설정 파일을 받습니다. 이 요청에는 이용자나 저장한 내용에 관한 정보가 담기지 않습니다. 다른 모든 요청과 마찬가지로 IP 주소는 호스팅 업체에 전달됩니다.",
        ],
      },
      {
        heading: "iPhone에만 남는 정보",
        paragraphs: [
          "저장한 게시물(본문, 작성자 이름과 아이디, 사진, 동영상, 링크)과 폴더, 설정은 기기 안의 앱 저장 공간에만 보관됩니다.",
          "iPhone을 iCloud나 컴퓨터에 백업하면 이 데이터가 백업에 포함될 수 있으며, 백업은 Apple의 약관에 따라 처리됩니다.",
          "저장한 게시물은 앱에서 언제든지 삭제할 수 있습니다. 앱을 삭제하면 앱이 저장한 모든 데이터가 함께 지워집니다.",
        ],
      },
      {
        heading: "Threads와의 통신",
        paragraphs: [
          "게시물을 저장할 때 Spools는 웹 브라우저와 비슷한 방식으로, 해당 게시물의 공개 페이지와 미디어를 Meta가 운영하는 Threads에서 기기로 직접 불러옵니다. 이때 IP 주소처럼 이러한 요청에 따르는 기술 정보가 Meta에 전달되며, Meta는 자체 개인정보 처리방침에 따라 이를 처리합니다.",
          "Spools는 Threads 계정에 로그인하지 않으며 비밀번호를 요구하지 않습니다.",
        ],
      },
      {
        heading: "구매",
        paragraphs: [
          "Spools Unlimited는 Apple의 앱 내 구입으로 판매됩니다. 결제는 Apple이 처리합니다. 저희는 이름, 결제 정보, Apple 계정을 받지 않습니다. 앱은 구매 여부만 Apple에 확인합니다.",
        ],
      },
      {
        heading: "문의할 때",
        paragraphs: [
          "이메일로 문의하시면 이메일 주소와 보내신 내용을 받게 됩니다. 이 정보는 답변하는 데에만 쓰고, 다른 곳에 제공하지 않으며, 더 이상 필요하지 않으면 삭제합니다.",
        ],
      },
      {
        heading: "이 웹사이트",
        paragraphs: [
          "이 사이트는 쿠키와 분석 도구를 쓰지 않습니다. 언어를 직접 고르면 그 선택이 브라우저에 기억됩니다. 호스팅 업체는 서비스 운영과 보안을 위해 IP 주소, 요청 시각 같은 일반적인 서버 기록을 보관할 수 있습니다.",
        ],
      },
      {
        heading: "아동",
        paragraphs: [
          "Spools는 만 13세 미만 아동을 대상으로 하지 않으며, 다른 모든 이용자와 마찬가지로 아동의 정보도 수집하지 않습니다.",
        ],
      },
      {
        heading: "변경",
        paragraphs: [
          "이 방침이 바뀌면 이 페이지와 위의 시행일을 고칩니다.",
        ],
      },
    ],
    contact: {
      heading: "문의",
      body: "이 방침에 대한 문의는 다음 주소로 보내 주세요.",
    },
    back: "Spools로 돌아가기",
  },

  ja: {
    meta: {
      title: "プライバシーポリシー — Spools",
      description:
        "Spoolsは個人情報を収集しません。保存した投稿はiPhoneにだけ残ります。アカウント、解析、トラッキングはありません。",
    },
    title: "プライバシーポリシー",
    effectiveLabel: "施行日",
    effectiveDate: "2026年12月11日",
    intro: [
      "Spoolsはeucaが開発したiPhoneアプリで、Threadsの投稿をデバイスに保存します。このポリシーでは、アプリとこのウェブサイトを利用する際に情報がどのように扱われるかを説明します。",
      "要約すると、Spoolsは個人情報を収集しません。",
    ],
    sections: [
      {
        heading: "収集する情報",
        paragraphs: [
          "ありません。Spoolsにはアカウント、解析ツール、広告、トラッキングがありません。保存した内容を受け取るサーバーを運営していないため、私たちがライブラリを見ることはできません。",
          "アプリは、Threadsに変更があっても保存を続けられるように、1日に1回ほどこのウェブサイトから小さな設定ファイルを取得します。この通信には、利用者や保存した内容に関する情報は含まれません。ほかの通信と同じく、IPアドレスはホスティング事業者に送信されます。",
        ],
      },
      {
        heading: "iPhoneにだけ残る情報",
        paragraphs: [
          "保存した投稿（本文、投稿者の名前とユーザーネーム、写真、動画、リンク）、フォルダ、設定は、デバイス内のアプリの保存領域にのみ保管されます。",
          "iPhoneをiCloudやコンピュータにバックアップすると、このデータがバックアップに含まれることがあります。バックアップはAppleの規約に基づいて取り扱われます。",
          "保存した投稿はアプリからいつでも削除できます。アプリを削除すると、アプリが保存したデータはすべて削除されます。",
        ],
      },
      {
        heading: "Threadsとの通信",
        paragraphs: [
          "投稿を保存するとき、Spoolsはウェブブラウザと同じように、その投稿の公開ページとメディアを、Metaが運営するThreadsからデバイスに直接読み込みます。このとき、IPアドレスなど、こうした通信に伴う技術情報がMetaに送信され、Metaは自社のプライバシーポリシーに基づいてこれを取り扱います。",
          "SpoolsはThreadsアカウントにログインせず、パスワードを求めることもありません。",
        ],
      },
      {
        heading: "購入",
        paragraphs: [
          "Spools UnlimitedはAppleのアプリ内課金で販売されます。決済はAppleが処理します。私たちがお名前、お支払い情報、Appleアカウントを受け取ることはありません。アプリは購入の有無だけをAppleに確認します。",
        ],
      },
      {
        heading: "お問い合わせの際",
        paragraphs: [
          "メールでお問い合わせいただくと、メールアドレスとお送りいただいた内容を受け取ります。この情報は返信のためだけに使用し、第三者に提供せず、不要になった時点で削除します。",
        ],
      },
      {
        heading: "このウェブサイト",
        paragraphs: [
          "このサイトはCookieも解析ツールも使用しません。言語を選択すると、その選択がブラウザに記憶されます。ホスティング事業者は、サービスの運営と安全のために、IPアドレスやアクセス日時などの一般的なサーバーログを保管することがあります。",
        ],
      },
      {
        heading: "お子様",
        paragraphs: [
          "Spoolsは13歳未満のお子様を対象としておらず、ほかのすべての利用者と同じく、お子様の情報も収集しません。",
        ],
      },
      {
        heading: "変更",
        paragraphs: [
          "このポリシーを変更した場合は、このページと上記の施行日を更新します。",
        ],
      },
    ],
    contact: {
      heading: "お問い合わせ",
      body: "このポリシーに関するお問い合わせは、次のアドレスまでお送りください。",
    },
    back: "Spoolsに戻る",
  },
};
