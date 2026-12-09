
function Home() {
    return (
        <main>

            <section className="bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-28 text-center text-white">

                <h1 className="mb-5 text-4xl font-bold md:text-5xl">
                    Your Journey Starts Here
                </h1>

                <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
                    Find buses, choose your seats, and book
                    your tickets with ease.
                </p>

                <a
                    href="#search"
                    className="inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                    Explore Buses
                </a>

            </section>

            <section className="mx-auto max-w-7xl px-6 py-16 text-center" id="about">

                <h2 className="mb-10 text-3xl font-bold text-gray-900">
                    Why Choose TravelEase?
                </h2>

                <div className="grid gap-6 md:grid-cols-3">

                    {[
                        {
                            title: "Easy Booking",
                            description: "Book your bus tickets with ease."
                        },
                        {
                            title: "Seat Selection",
                            description: "Choose your preferred available seats."
                        },
                        {
                            title: "Manage Bookings",
                            description: "View and manage your travel bookings."
                        }
                    ].map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <h3 className="mb-3 text-xl font-semibold">
                                {feature.title}
                            </h3>

                            <p className="text-gray-500">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>

            </section>

        </main>
    );
}

export default Home;
