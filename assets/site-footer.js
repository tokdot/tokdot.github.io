(() => {
  const mount = document.querySelector("[data-site-footer]");
  if (!mount) {
    console.error("サイト共通フッターの挿入先が見つかりません。");
    return;
  }

  const currentScript = document.currentScript;
  if (!currentScript || !currentScript.src) {
    console.error("サイト共通フッターのスクリプトURLを取得できません。");
    return;
  }

  const siteRoot = new URL("../", currentScript.src);
  const blogUrl = new URL("blog/index.html", siteRoot).href;
  const month = String(new Date().getMonth() + 1).padStart(2, "0");
  const tenUrl = new URL(`assets/Ten-chan/Ten-chan_${month}.webp`, siteRoot).href;

  mount.innerHTML = `
    <footer class="footer">
      <div class="footer-inner">
        <a class="footer-brand" href="${blogUrl}">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
            <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>
          </svg>
          開発ノート
        </a>
        <button class="terms-trigger" type="button" aria-haspopup="dialog" aria-controls="terms-dialog">
          © 2026 Tok.DoT
          <small>利用規約・プライバシー</small>
        </button>
        <button class="ofuse-trigger" type="button" aria-haspopup="dialog" aria-controls="ofuse-dialog">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="#ffb29e" stroke="#bd4938" stroke-width="1.8" stroke-linejoin="round">
            <path d="M12 20.5C10 19 2.5 14 2.5 8.5A5 5 0 0 1 12 6.3a5 5 0 0 1 9.5 2.2c0 5.5-7.5 10.5-9.5 12Z"/>
          </svg>
          感想・応援
        </button>
      </div>
    </footer>

    <dialog class="ofuse-dialog" id="ofuse-dialog" aria-labelledby="ofuse-dialog-title">
      <button class="ofuse-dialog-close" type="button" aria-label="閉じる">×</button>
      <img class="ofuse-ten" src="${tenUrl}" alt="てんちゃん" width="88" height="88" loading="lazy">
      <h2 id="ofuse-dialog-title">感想・応援を<wbr>ありがとうございます</h2>
      <p>アプリを使ってくださることが、<br>何よりの励みになっています。</p>
      <p><span class="ofuse-example">「使ってみたよ」</span><span class="ofuse-example">「便利だったよ」</span><br>
        <span class="ofuse-example">「こんな機能があったらいいな」</span></p>
      <p>そんなひと言がうれしいです。</p>
      <p class="ofuse-dialog-note">感想だけでも、お気軽にどうぞ。<br>メッセージのみは200文字以内です。<br>支援は任意です。</p>
      <a class="ofuse-dialog-link" href="https://ofuse.me/o?uid=142822" target="_blank" rel="noopener noreferrer">感想・応援を送る ↗</a>
      <p class="ofuse-dialog-disclosure">外部サービス「OFUSE」が開きます。</p>
      <p class="ofuse-dialog-policy">個別の返信や、機能の追加・変更をお約束するものではありません。</p>
    </dialog>

    <dialog class="terms-dialog" id="terms-dialog" aria-labelledby="terms-dialog-title">
      <button class="terms-dialog-close" type="button" aria-label="利用規約を閉じる" autofocus>×</button>
      <h2 id="terms-dialog-title"><small>Tok.DoT公式サイト</small>利用規約・免責事項・<wbr>プライバシーポリシー</h2>
      <div class="terms-dialog-body" tabindex="0" role="region" aria-labelledby="terms-dialog-title">
        <p class="terms-updated">最終更新日：<time datetime="2026-12-27">2026年12月27日</time></p>
        <p>本規約は、Tok.DoT公式サイト（以下「本サイト」）の利用条件および情報の取り扱いについて定めるものです。本サイトを閲覧・利用する方（以下「利用者」）は、本規約に同意のうえご利用ください。</p>

        <h3>1. 本サイトの利用</h3>
        <p>本サイトは、Tok.DoTが制作するアプリや開発ノート等の情報を紹介するものです。本サイトは無料でご利用いただけます。掲載する各アプリには個別の利用規約等が適用されますので、アプリの利用にあたっては各アプリ内の案内をご確認ください。</p>

        <h3>2. 禁止事項</h3>
        <p>利用者は、法令または公序良俗に反する行為、第三者の権利を侵害する行為、本サイトの運営を妨げる行為、不正アクセスや本サイトの改ざんその他これらに類する行為を行わないものとします。</p>

        <h3>3. 著作権等</h3>
        <p>本サイトに掲載する文章、画像、イラスト、ロゴ、キャラクター、キャラクター設定、デザイン等に関する著作権その他の知的財産権は、当該権利が認められる範囲において、Tok.DoTまたは正当な権利を有する第三者に帰属します。</p>
        <p>法令で認められる場合を除き、権利者の許可なく、これらを複製、転載、改変、再配布または商用利用することを禁止します。</p>
        <p>なお、本サイトや各アプリへのリンクの共有、SNS等でのご紹介は歓迎いたします。</p>

        <h3>4. 免責事項</h3>
        <p>本サイトでは情報の正確性・最新性に配慮していますが、その完全性や有用性を保証するものではありません。本サイトの内容は予告なく変更、更新または公開を終了する場合があります。</p>
        <p>本サイトの利用または利用不能によって生じた損害について、運営者は、法令上認められる範囲で責任を負いません。ただし、運営者の故意または重大な過失による場合は、この限りではありません。消費者契約法その他の法令により免責や責任の制限が認められない場合は、その法令に従います。</p>
        <p>本サイトからリンクする外部サイト・サービスは、それぞれの提供者が運営するものです。外部サイト・サービスの利用条件や情報の取り扱いをご確認のうえ、利用者自身の判断と責任でご利用ください。</p>

        <h3>5. プライバシーポリシー</h3>
        <p>本サイトには、氏名やメールアドレスを入力するフォームはありません。サイトの表示や安全な運営、利用状況の把握と改善のため、閲覧時にブラウザから外部サービスへ情報が送信されることがあります。送信先や利用目的は以下のとおりです。</p>

        <h3>6. アクセス解析・Cookieについて</h3>
        <p>本サイトでは、利用状況を把握し、サイトを改善するため、Google アナリティクス（GA4）のタグを設置しています。Cookieなどを通じて、閲覧したページやブラウザ、端末に関する情報などがGoogleに送信され、分析に利用されることがあります。</p>
        <p>Cookieの保存は、ブラウザの設定で制限または拒否できます。</p>
        <p>また、対応ブラウザでは、Googleが提供するオプトアウト アドオンを利用することで、Google アナリティクスによるアクセス解析でのデータの利用を無効にすることができます。</p>
        <p>Googleによる情報の取り扱いやアクセス解析の無効化については、次の資料をご確認ください。</p>
        <ul>
          <li><a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer">Googleによるサイトやアプリの情報の利用</a></li>
          <li><a href="https://policies.google.com/privacy?hl=ja" target="_blank" rel="noopener noreferrer">Googleのプライバシーポリシー</a></li>
          <li><a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener noreferrer">Google アナリティクス オプトアウト アドオン</a></li>
        </ul>

        <h3>7. 外部サービスについて</h3>
        <p>本サイトの公開にはGitHub Pagesを利用しています。サイトへのアクセス時に、GitHubがセキュリティ目的で訪問者のIPアドレスを記録・保存します。詳しくは<a href="https://docs.github.com/ja/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener noreferrer">GitHub Pagesの公式説明</a>をご覧ください。</p>
        <p>文字の表示にはGoogle Fontsを利用しています。フォントの読み込み時に、ブラウザからGoogleへIPアドレスなどの通信に必要な情報が送信されます。</p>
        <p>本サイトからアプリや外部サイトへ移動した後は、移動先の利用規約やプライバシーポリシーをご確認ください。</p>

        <h3>8. お問い合わせ・感想・応援（OFUSE）について</h3>
        <p>外部サービス「OFUSE」で、本サイトや各アプリへのお問い合わせ・ご意見・ご感想・応援を受け付けています。</p>
        <p>お問い合わせ等は、OFUSEの通常のファンレター機能（200文字以内）を利用して、無料でお送りいただけます。</p>
        <p>金銭的な支援は任意です。支援の有無にかかわらず、本サイトや各アプリをご利用いただけます。</p>
        <p>お問い合わせ等への個別の返信や、ご支援に対する特典の提供、機能の追加・変更、開発の継続をお約束するものではありません。</p>
        <p>なお、メッセージの公開範囲をご確認のうえ、個人情報や機密情報の記載はお控えください。</p>
        <p>OFUSEの利用や決済、個人情報の取り扱いについては、以下をご確認ください。</p>
        <ul>
          <li><a href="https://ofuse.me/terms" target="_blank" rel="noopener noreferrer">OFUSEの利用規約</a></li>
          <li><a href="https://sozi.co.jp/privacy" target="_blank" rel="noopener noreferrer">運営会社Soziのプライバシーポリシー</a></li>
        </ul>

        <h3>9. 規約の改訂</h3>
        <p>法令やサービス内容の変更などに応じて、必要な範囲で本規約を改訂することがあります。</p>
        <p>本規約を改訂する場合は、法令に従い、変更内容および適用開始日を本サイト上の適切な方法によりお知らせします。</p>
      </div>
      <button class="scroll-hint" type="button"><span aria-hidden="true">↓</span> 続きを表示</button>
    </dialog>
  `;

  const ofuseDialog = mount.querySelector("#ofuse-dialog");
  const ofuseTrigger = mount.querySelector(".ofuse-trigger");
  const ofuseClose = mount.querySelector(".ofuse-dialog-close");
  const termsDialog = mount.querySelector("#terms-dialog");
  const termsTrigger = mount.querySelector(".terms-trigger");
  const termsClose = mount.querySelector(".terms-dialog-close");

  if (ofuseDialog && ofuseTrigger && ofuseClose) {
    ofuseTrigger.addEventListener("click", () => showModalKeepingScroll(ofuseDialog));
    ofuseClose.addEventListener("click", () => ofuseDialog.close());
    ofuseDialog.addEventListener("click", (event) => {
      if (event.target === ofuseDialog) ofuseDialog.close();
    });
  }

  if (termsDialog && termsTrigger && termsClose) {
    const body = termsDialog.querySelector(".terms-dialog-body");
    const hint = termsDialog.querySelector(".scroll-hint");
    let hintTimer;

    function updateTermsHint() {
      hint.classList.toggle("visible", termsDialog.open && !hintTimer &&
        body.scrollHeight - body.clientHeight - body.scrollTop > 1);
    }

    hint.addEventListener("click", () => {
      body.scrollBy({
        top: Math.min(body.clientHeight * 0.5, 400),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
      });
    });
    body.addEventListener("scroll", () => {
      clearTimeout(hintTimer);
      hint.classList.remove("visible");
      hintTimer = setTimeout(() => {
        hintTimer = null;
        updateTermsHint();
      }, 300);
    }, { passive: true });
    window.addEventListener("resize", updateTermsHint);
    if ("ResizeObserver" in window) new ResizeObserver(updateTermsHint).observe(body);

    termsTrigger.addEventListener("click", () => {
      showModalKeepingScroll(termsDialog);
      updateTermsHint();
    });
    termsClose.addEventListener("click", () => termsDialog.close());
    termsDialog.addEventListener("click", (event) => {
      if (event.target === termsDialog) termsDialog.close();
    });
  }
})();

function showModalKeepingScroll(dialog) {
  if (dialog.open) return;
  const root = document.documentElement;
  const overflow = root.style.overflow;
  const position = { left: window.scrollX, top: window.scrollY, behavior: "instant" };

  dialog.showModal();
  root.style.overflow = "hidden";
  window.scrollTo(position);
  const observer = new MutationObserver(() => {
    if (dialog.open) return;
    observer.disconnect();
    root.style.overflow = overflow;
    window.scrollTo(position);
  });
  observer.observe(dialog, { attributeFilter: ["open"] });
}
