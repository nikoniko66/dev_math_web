const APP_NAME = "ぴたり";
const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-[#E2E5EA] py-8 px-4 text-center text-xs text-[#5B6470]">
      {/* AD SLOT (未実装) */}
      <p className="mb-3">
        本ツールは<strong>検算・学習の補助</strong>を目的としています。
        課題の解答そのものの代替を意図したものではありません。
      </p>
      <p>
        © {YEAR} {APP_NAME}
      </p>
    </footer>
  );
}
