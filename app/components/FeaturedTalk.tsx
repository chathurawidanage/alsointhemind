import { leagueSpartan, figTree } from "../fonts";

export const FeaturedTalk = () => {
    return (
        <section id="featured-talk" className="py-16 bg-white border-b border-gray-100 scroll-mt-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-orange-100/80 shadow-lg bg-gray-900">
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube-nocookie.com/embed/gxi79g-gcuE?rel=0"
                        title="Venerable Gnanaloka — 25 Years of Notes & the Story Behind the Book"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-center sm:text-left px-1">
                    <span className={`text-xs font-bold uppercase tracking-[0.2em] text-book-orange ${leagueSpartan.className}`}>
                        In His Own Words
                    </span>
                    <p className={`text-gray-600 text-sm sm:text-base ${figTree.className}`}>
                        Venerable Gnanaloka on meeting his teacher and the 25 years of notes behind this book
                    </p>
                </div>
            </div>
        </section>
    );
};
