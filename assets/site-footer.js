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

  mount.innerHTML = `
    <footer class="footer">
      <div class="footer-inner">
        <a class="footer-brand" href="${blogUrl}">開発ノート</a>
        <button class="terms-trigger" type="button" aria-haspopup="dialog" aria-controls="terms-dialog" aria-label="Tok.DoT公式サイトの利用規約・免責事項">© 2026 Tok.DoT</button>
        <button class="ofuse-trigger" type="button" aria-haspopup="dialog" aria-controls="ofuse-dialog">感想・応援</button>
      </div>
    </footer>

    <dialog class="ofuse-dialog" id="ofuse-dialog" aria-labelledby="ofuse-dialog-title">
      <button class="ofuse-dialog-close" type="button" aria-label="閉じる">×</button>
      <h2 id="ofuse-dialog-title">感想・応援を送ってくださる方へ</h2>
      <p>サイトやアプリの感想をメッセージで送ったり、支援を添えて応援したりできます。</p>
      <p class="ofuse-dialog-note">※メッセージのみは200文字以内。<br>支援は任意です。</p>
      <p class="ofuse-dialog-policy">いただいたご感想・応援への個別返信や、機能追加・変更をお約束するものではありません。</p>
      <a class="ofuse-dialog-link" href="https://ofuse.me/o?uid=142822" target="_blank" rel="noopener noreferrer">感想・応援を送る ↗</a>
      <p class="ofuse-dialog-disclosure">※送信には外部サービス「OFUSE」を利用しています。</p>
    </dialog>

    <dialog class="terms-dialog" id="terms-dialog" aria-labelledby="terms-dialog-title">
      <button class="terms-dialog-close" type="button" aria-label="利用規約を閉じる">×</button>
      <h2 id="terms-dialog-title">Tok.DoT公式サイト 利用規約・免責事項</h2>
      <div class="terms-dialog-body">
        <p>最終更新日：2026年12月16日</p>
        <p>本規約は、Tok.DoT公式サイト（以下「本サイト」）の利用条件および情報の取り扱いについて定めるものです。本サイトを閲覧・利用する方（以下「利用者」）は、本規約に同意のうえご利用ください。</p>

        <h3>1. 本サイトの利用</h3>
        <p>本サイトは、Tok.DoTが制作するアプリや開発ノート等の情報を紹介するものです。本サイトは無料でご利用いただけます。掲載する各アプリには個別の利用規約等が適用されますので、アプリの利用にあたっては各アプリ内の案内をご確認ください。</p>

        <h3>2. 禁止事項</h3>
        <p>利用者は、法令または公序良俗に反する行為、第三者の権利を侵害する行為、本サイトの運営を妨げる行為、不正アクセスや本サイトの改ざんその他これらに類する行為を行わないものとします。</p>

        <h3>3. 著作権等</h3>
        <p>本サイトに掲載する文章、画像、ロゴ、デザイン等の著作権その他の知的財産権は、Tok.DoTまたは正当な権利を有する第三者に帰属します。法令で認められる場合を除き、権利者の許可なく複製、転載、改変、再配布または商用利用することを禁止します。</p>

        <h3>4. 免責事項</h3>
        <p>本サイトでは情報の正確性・最新性に配慮していますが、その完全性や有用性を保証するものではありません。本サイトの内容は予告なく変更、更新または公開を終了する場合があります。法令上許容される範囲において、本サイトの利用または利用不能によって生じた損害について運営者は責任を負いません。ただし、運営者の故意または重大な過失による場合はこの限りではありません。</p>
        <p>本サイトからリンクする外部サイト・サービスは、それぞれの提供者が運営するものです。外部サイト・サービスの利用条件や情報の取り扱いをご確認のうえ、利用者自身の判断と責任でご利用ください。</p>

        <h3>5. アクセス解析・情報の取り扱い</h3>
        <p>本サイトでは、利用状況の把握とサービス改善のため、Googleが提供するGoogle Analytics（GA4）を利用しています。Google AnalyticsはCookie等を利用し、閲覧ページ、ブラウザや端末に関する情報などを収集する場合があります。収集された情報はGoogleに送信され、利用状況の分析や本サイトの改善に利用されます。詳しくは<a href="https://policies.google.com/privacy?hl=ja" target="_blank" rel="noopener noreferrer">Googleのプライバシーポリシー</a>をご確認ください。</p>
        <p>本サイトでは表示用フォントをGoogle Fontsから読み込んでいます。また、OFUSE等の外部サービスへのリンクを設置しています。これらのサービスへの接続時には、サービスの提供に必要な情報が各提供者に送信される場合があります。外部サービスにおける情報の取り扱いは、各提供者のプライバシーポリシー等をご確認ください。本サイト上で氏名やメールアドレス等を入力するフォームは設けていません。</p>

        <h3>6. 規約の改訂</h3>
        <p>本規約は、必要に応じて改訂する場合があります。改訂後の内容は本サイト上に掲載した時点から適用されます。</p>
      </div>
    </dialog>
  `;

  const ofuseDialog = mount.querySelector("#ofuse-dialog");
  const ofuseTrigger = mount.querySelector(".ofuse-trigger");
  const ofuseClose = mount.querySelector(".ofuse-dialog-close");
  const termsDialog = mount.querySelector("#terms-dialog");
  const termsTrigger = mount.querySelector(".terms-trigger");
  const termsClose = mount.querySelector(".terms-dialog-close");

  if (ofuseDialog && ofuseTrigger && ofuseClose) {
    ofuseTrigger.addEventListener("click", () => ofuseDialog.showModal());
    ofuseClose.addEventListener("click", () => ofuseDialog.close());
    ofuseDialog.addEventListener("click", (event) => {
      if (event.target === ofuseDialog) ofuseDialog.close();
    });
  }

  if (termsDialog && termsTrigger && termsClose) {
    termsTrigger.addEventListener("click", () => termsDialog.showModal());
    termsClose.addEventListener("click", () => termsDialog.close());
    termsDialog.addEventListener("click", (event) => {
      if (event.target === termsDialog) termsDialog.close();
    });
  }
})();
