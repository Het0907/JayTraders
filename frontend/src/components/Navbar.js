import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { catalogPdf, productLines } from '../config/catalog';

const navItem = 'flex min-h-11 items-center gap-2 rounded px-3 xl:px-4 text-lg xl:text-xl font-semibold hover:text-crimson';
const navLink = ({ isActive }) => navItem + (isActive ? ' text-crimson' : ' text-graphite');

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

    const hidden = isHeaderHidden && !isDropdownOpen && !isMenuOpen;

    return (
        <header ref={headerRef} onFocusCapture={() => setIsHeaderHidden(false)}
            className={`sticky top-0 z-50 border-b border-mill bg-white transition-transform duration-200 motion-reduce:transition-none ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
            <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 lg:h-24">
                <Link to="/" onClick={closeMenus} aria-label="Jay Traders home" className="flex shrink-0 items-center gap-2.5 text-crimson lg:gap-3.5">
                    <img src="/images/jay-traders-mark-lg.webp" alt="Jay Traders logo" className="h-[3.375rem] w-auto lg:h-[4.625rem]" />
                    <span className="brand-name whitespace-nowrap text-[1.8rem] min-[380px]:text-[2.35rem] lg:text-[2.6rem] xl:text-[3.25rem]">Jay Traders</span>
                </Link>
                <button ref={menuButton} type="button" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen} aria-controls="site-navigation"
                    onClick={() => { setIsMenuOpen(!isMenuOpen); setIsDropdownOpen(false); }}
                    className="-mr-2 grid h-11 w-11 place-items-center rounded hover:bg-fog lg:hidden">
                    {isMenuOpen ? <X size="1.5rem" /> : <Menu size="1.5rem" />}
                </button>
                <nav id="site-navigation" aria-label="Main navigation"
                    className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-auto border-b border-mill bg-white p-4 shadow-xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none`}>
                    <NavLink to="/" end onClick={closeMenus} className={navLink}>Home</NavLink>
                    <div className="relative">
                        <button type="button" ref={productsButton} aria-controls="product-navigation" aria-expanded={isDropdownOpen}
                            className={`${navItem} w-full justify-between ${isDropdownOpen || location.pathname.startsWith('/category/') ? 'text-crimson' : 'text-graphite'}`}
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                            Products <ChevronDown size="1.0625rem" aria-hidden="true" className={isDropdownOpen ? 'rotate-180' : ''} />
                        </button>
                        {isDropdownOpen && (
                            <div id="product-navigation" className="rounded-lg bg-white lg:absolute lg:left-1/2 lg:top-full lg:mt-3 lg:w-[21rem] lg:-translate-x-1/2 lg:border lg:border-mill lg:p-2 lg:shadow-xl">
                                {productLines.map((line) => (
                                    <NavLink key={line.slug} to={`/category/${line.slug}`} onClick={closeMenus}
                                        className="flex items-center gap-4 rounded p-2 text-lg font-semibold hover:bg-fog aria-[current=page]:text-crimson">
                                        <img src={line.image} alt="" className="h-12 w-16 rounded bg-fog object-cover" />
                                        {line.name}
                                    </NavLink>
                                ))}
                            </div>
                        )}
                    </div>
                    <NavLink to="/about" onClick={closeMenus} className={navLink}>About us</NavLink>
                    <a href={catalogPdf} download="Catalogue-JayTraders.pdf" onClick={closeMenus} className={navItem}>Brochure</a>
                    <Link to="/contact" onClick={closeMenus} className="btn btn-primary mt-2 text-lg lg:ml-2 lg:mt-0 xl:ml-4 xl:px-6 xl:text-xl">Contact us</Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
