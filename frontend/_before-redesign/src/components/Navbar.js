import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Download, Menu, X } from 'lucide-react';
import { catalogPdf, productLines } from '../config/catalog';

const navItem = 'flex min-h-11 items-center gap-2 rounded-sm px-3 text-base font-semibold transition-colors hover:bg-stone-200/60 hover:text-[#ad102b]';
const navLink = ({ isActive }) => navItem + (isActive ? ' text-[#ad102b]' : ' text-stone-700');

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isHeaderHidden, setIsHeaderHidden] = useState(false);
    const location = useLocation();
    const headerRef = useRef(null);
    const menuButton = useRef(null);
    const productsButton = useRef(null);

    useEffect(() => {
        const getScrollY = () => {
            const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            return Math.min(maxY, Math.max(0, window.scrollY));
        };
        let previousY = getScrollY();
        setIsHeaderHidden(false);

        function handleScroll() {
            const currentY = getScrollY();
            if (currentY === previousY) return;
            setIsHeaderHidden(currentY > previousY);
            previousY = currentY;
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    useEffect(() => {
        const openProducts = () => {
            if (window.innerWidth < 1024) setIsMenuOpen(true);
            setIsDropdownOpen(true);
        };
        window.addEventListener('openProductCategoriesDropdown', openProducts);
        return () => window.removeEventListener('openProductCategoriesDropdown', openProducts);
    }, []);

    function closeMenus() {
        setIsDropdownOpen(false);
        setIsMenuOpen(false);
    }

    useEffect(() => {
        if (!isMenuOpen && !isDropdownOpen) return;
        const outside = (event) => {
            if (!headerRef.current?.contains(event.target)) closeMenus();
        };
        const escape = (event) => {
            if (event.key !== 'Escape') return;
            if (isDropdownOpen) {
                setIsDropdownOpen(false);
                productsButton.current?.focus();
            } else {
                setIsMenuOpen(false);
                menuButton.current?.focus();
            }
        };
        document.addEventListener('pointerdown', outside);
        document.addEventListener('focusin', outside);
        document.addEventListener('keydown', escape);
        return () => {
            document.removeEventListener('pointerdown', outside);
            document.removeEventListener('focusin', outside);
            document.removeEventListener('keydown', escape);
        };
    }, [isMenuOpen, isDropdownOpen]);

    return (
        <>
            <header ref={headerRef} onFocusCapture={() => setIsHeaderHidden(false)}
                className={`sticky top-0 z-50 border-b border-stone-300 bg-[#f7f6f2] text-[#202522] transition-transform duration-200 motion-reduce:transition-none ${isHeaderHidden && !isDropdownOpen && !isMenuOpen ? '-translate-y-full' : 'translate-y-0'}`}>
                <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-3 px-5 sm:h-20 sm:px-9 lg:px-16">
                    <Link to="/home" onClick={closeMenus} aria-label="Jay Traders home" className="flex shrink-0 items-center gap-2.5">
                        <img src="/images/jay-traders-mark.webp" alt="" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
                        <span className="whitespace-nowrap text-[1.65rem] font-bold leading-none tracking-tight text-[#ad102b] sm:text-[2rem]">Jay Traders</span>
                    </Link>
                    <button ref={menuButton} type="button" aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isMenuOpen} aria-controls="site-navigation"
                        onClick={() => { setIsMenuOpen(!isMenuOpen); setIsDropdownOpen(false); }}
                        className="grid h-11 w-11 place-items-center rounded-sm border border-stone-300 lg:hidden">
                        {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                    <nav id="site-navigation" aria-label="Main navigation"
                        className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-auto border-t border-stone-200 bg-[#f7f6f2] p-4 shadow-xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none`}>
                        <NavLink to="/home" onClick={closeMenus} className={navLink}>Home</NavLink>
                        <div className="relative">
                            <button type="button" ref={productsButton} aria-controls="product-navigation" aria-expanded={isDropdownOpen}
                                className={`${navItem} w-full justify-between ${isDropdownOpen || location.pathname.startsWith('/category/') ? 'text-[#ad102b]' : 'text-stone-700'}`}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                                Products <ChevronDown size={15} className={isDropdownOpen ? 'rotate-180' : ''} />
                            </button>
                            {isDropdownOpen && (
                                <div id="product-navigation" className="rounded-md border border-stone-200 bg-white p-2 lg:absolute lg:left-1/2 lg:top-full lg:mt-2 lg:w-80 lg:-translate-x-1/2 lg:shadow-xl">
                                    {productLines.map((line) => (
                                        <NavLink key={line.slug} to={`/category/${line.slug}`} onClick={closeMenus}
                                            className="group flex items-center gap-3 rounded-sm p-2 text-base font-semibold hover:bg-[#f7f6f2] aria-[current=page]:text-[#ad102b]">
                                            <img src={line.image} alt="" className="h-10 w-14 rounded-sm object-cover" />
                                            {line.name}
                                            <ArrowUpRight size={15} className="ml-auto text-stone-500 group-hover:text-[#ad102b]" />
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                        <NavLink to="/about" onClick={closeMenus} className={navLink}>About us</NavLink>
                        <a href={catalogPdf} download="Catalogue-JayTraders.pdf" onClick={closeMenus} className={navItem}><Download size={16} /> Brochure</a>
                        <Link to="/contact" onClick={closeMenus} className="mt-2 inline-flex min-h-11 items-center justify-center gap-3 rounded-sm bg-[#c8102e] px-5 text-base font-bold text-white hover:bg-[#a40d26] lg:ml-4 lg:mt-0">
                            Contact us <ArrowUpRight size={16} />
                        </Link>
                    </nav>
                </div>
            </header>

            <style>{`


                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-8px) scale(0.98); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }

                @keyframes slide-down {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-fade-in {
                    animation: fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .animate-slide-down {
                    animation: slide-down 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                @media (prefers-reduced-motion: reduce) {
                    .animate-fade-in, .animate-slide-down { animation: none !important; }
                }
            `}</style>
        </>
    );
};

export default Navbar;
