export const Footer = () => {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 mt-10 px-4 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium tracking-wide">
                © {new Date().getFullYear()} @himanshupatro. All rights reserved.
            </p>
            <div className="flex gap-x-4 text-sm">
                <a
                    href="#"
                    className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors duration-200 underline-offset-4 hover:underline"
                >
                    Privacy Policy
                </a>
                <a
                    href="#"
                    className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors duration-200 underline-offset-4 hover:underline"
                >
                    Terms of Service
                </a>
            </div>
        </footer>
    );
};
