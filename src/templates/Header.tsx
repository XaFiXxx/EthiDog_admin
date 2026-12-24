export default function Header({ pageTitle, onOpenMenu }: { pageTitle: string; onOpenMenu: () => void }) {
  return (
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#E3E8E0] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Ouvrir le menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3E8E0] text-xl lg:hidden"
            >
              ☰
            </button>

            <div>
              <p className="text-xs text-[#87958A]">
                Administration
              </p>

              <h1 className="text-xl font-bold text-[#173F2B]">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8EFE8] text-sm font-bold text-[#173F2B]">
            A
          </div>
        </header>

  );
}
