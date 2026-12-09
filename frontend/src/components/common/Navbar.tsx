
function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                <a href="/" className="text-2xl font-bold text-blue-600">
                    TravelEase
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    <a href="/" className="text-gray-700 hover:text-blue-600">
                        Home
                    </a>
                    <a href="#search" className="text-gray-700 hover:text-blue-600">
                        Search Buses
                    </a>
                    <a href="#about" className="text-gray-700 hover:text-blue-600">
                        About
                    </a>
                    <a href="#contact" className="text-gray-700 hover:text-blue-600">
                        Contact
                    </a>
                </nav>

                <div className="flex items-center gap-3">
                    <a href="#login"
                       className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50">
                        Login
                    </a>

                    <a href="#register"
                       className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                        Register
                    </a>
                </div>

            </div>
        </header>
    );
}

export default Navbar;
