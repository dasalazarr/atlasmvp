export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <p className="text-sm text-center">
                    © {currentYear} Diego Salazar – AI & LLM Projects
                </p>
            </div>
        </footer>
    );
}
