export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-transparent dark:border-stone-800 dark:bg-transparent">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-stone-500 dark:text-stone-400 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Vimal Sharma. All rights reserved.
      </div>
    </footer>
  );
}
