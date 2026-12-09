
function Footer() {
    return (
        <footer className="mt-16 bg-gray-900 px-6 pt-12 text-white">

            <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

                <div>
                    <h2 className="mb-3 text-2xl font-bold text-blue-400">
                        TravelEase
                    </h2>
                    <p className="text-sm text-gray-400">
                        Making bus travel and ticket booking
                        simple and convenient.
                    </p>
                </div>

                <div>
                    <h3 className="mb-4 font-semibold">Quick Links</h3>
                    <div className="space-y-2 text-sm text-gray-400">
                        <p>Home</p>
                        <p>Search Buses</p>
                        <p>About Us</p>
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 font-semibold">Contact</h3>
                    <p className="text-sm text-gray-400">
                        support@travelease.com
                    </p>
                </div>

            </div>

            <div className="mx-auto mt-10 max-w-7xl border-t border-gray-700 py-5 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} TravelEase. All rights reserved.
            </div>

        </footer>
    );
}

export default Footer;
