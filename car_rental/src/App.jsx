import React, { useEffect, useMemo, useState } from "react";

/* =========================================================
   CAR DATA
========================================================= */

const CARS = [
  {
    id: "c1",
    brand: "Toyota",
    model: "Corolla",
    type: "Sedan",
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    pricePerDay: 4200,
    rating: 4.6,
    location: "Chennai",
    image:
      "https://images.unsplash.com/photo-1626072557464-90403d788e8d?w=900&auto=format&fit=crop&q=80",
    features: ["Bluetooth", "Rear Camera", "ABS"],
  },
  {
    id: "c2",
    brand: "Hyundai",
    model: "Creta",
    type: "SUV",
    transmission: "Manual",
    seats: 5,
    fuel: "Diesel",
    pricePerDay: 5800,
    rating: 4.4,
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1633359064754-804ba55e733f?w=900&auto=format&fit=crop&q=80",
    features: ["Android Auto", "Hill Assist", "6 Airbags"],
  },
  {
    id: "c3",
    brand: "Maruti",
    model: "Baleno",
    type: "Hatchback",
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    pricePerDay: 3600,
    rating: 4.2,
    location: "Hyderabad",
    image:
      "https://images.unsplash.com/photo-1663852408695-f57f4d75a536?w=900&auto=format&fit=crop&q=80",
    features: ["Apple CarPlay", "LED DRL", "Cruise"],
  },
  {
    id: "c4",
    brand: "Honda",
    model: "City",
    type: "Sedan",
    transmission: "Manual",
    seats: 5,
    fuel: "Petrol",
    pricePerDay: 5500,
    rating: 4.5,
    location: "Chennai",
    image:
      "https://images.unsplash.com/photo-1609676671207-d021525a635d?w=900&auto=format&fit=crop&q=80",
    features: ["Sunroof", "Lane Watch", "Climate"],
  },
  {
    id: "c5",
    brand: "Tata",
    model: "Nexon",
    type: "SUV",
    transmission: "Automatic",
    seats: 5,
    fuel: "EV",
    pricePerDay: 6500,
    rating: 4.7,
    location: "Pune",
    image:
      "https://images.unsplash.com/photo-1612694303197-6c7c56cda3a8?w=900&auto=format&fit=crop&q=80",
    features: ["Fast Charge", "ESP", "Auto Hold"],
  },
  {
    id: "c6",
    brand: "Mahindra",
    model: "Thar",
    type: "SUV",
    transmission: "Manual",
    seats: 4,
    fuel: "Diesel",
    pricePerDay: 7800,
    rating: 4.8,
    location: "Goa",
    image:
      "https://images.unsplash.com/photo-1633867179970-c54688bcfa33?w=900&auto=format&fit=crop&q=80",
    features: ["4x4", "Removable Top", "Traction"],
  },
  {
    id: "c7",
    brand: "Kia",
    model: "Seltos",
    type: "SUV",
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    pricePerDay: 6200,
    rating: 4.3,
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1659406189166-7c17fe5df12a?w=900&auto=format&fit=crop&q=80",
    features: ["Ventilated Seats", "HUD", "ADAS"],
  },
  {
    id: "c8",
    brand: "Skoda",
    model: "Octavia",
    type: "Sedan",
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    pricePerDay: 8800,
    rating: 4.9,
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1541845597-4b8d7bf81ebf?w=900&auto=format&fit=crop&q=80",
    features: ["DSG", "Virtual Cockpit", "Park Assist"],
  },
];

/* =========================================================
   EXTRAS
========================================================= */

const EXTRAS = [
  {
    id: "gps",
    label: "GPS Navigation",
    pricePerDay: 300,
  },
  {
    id: "child",
    label: "Child Seat",
    pricePerDay: 200,
  },
  {
    id: "ins",
    label: "Full Insurance",
    pricePerDay: 800,
  },
  {
    id: "wifi",
    label: "In-car Wi-Fi",
    pricePerDay: 400,
  },
];

/* =========================================================
   HELPERS
========================================================= */

const formatINR = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const daysBetween = (start, end) => {
  if (!start || !end) return 1;

  const startDate = new Date(start);
  const endDate = new Date(end);

  const difference =
    endDate.getTime() - startDate.getTime();

  if (difference <= 0) return 1;

  return Math.max(
    1,
    Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    )
  );
};

const saveData = (key, value) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );
  } catch {
    // Ignore localStorage errors
  }
};

const loadData = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);

    if (!data) return fallback;

    return JSON.parse(data);
  } catch {
    return fallback;
  }
};

/* =========================================================
   APP
========================================================= */

export default function App() {
  const [query, setQuery] = useState("");

  const [location, setLocation] =
    useState("All");

  const [type, setType] =
    useState("All");

  const [transmission, setTransmission] =
    useState("All");

  const [fuel, setFuel] =
    useState("All");

  const [seats, setSeats] =
    useState("Any");

  const [price, setPrice] =
    useState(10000);

  const [rating, setRating] =
    useState(0);

  const [pickup, setPickup] =
    useState("");

  const [dropoff, setDropoff] =
    useState("");

  const [favorites, setFavorites] =
    useState(() =>
      loadData("car-rental:favorites", [])
    );

  const [compare, setCompare] =
    useState([]);

  const [bookings, setBookings] =
    useState(() =>
      loadData("car-rental:bookings", [])
    );

  /* =======================================================
     SAVE FAVORITES
  ======================================================= */

  useEffect(() => {
    saveData(
      "car-rental:favorites",
      favorites
    );
  }, [favorites]);

  /* =======================================================
     SAVE BOOKINGS
  ======================================================= */

  useEffect(() => {
    saveData(
      "car-rental:bookings",
      bookings
    );
  }, [bookings]);

  /* =======================================================
     FILTER CARS
  ======================================================= */

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      const searchableText =
        `${car.brand} ${car.model} ${car.type} ${car.location}`.toLowerCase();

      const matchesSearch =
        searchableText.includes(
          query.toLowerCase()
        );

      const matchesLocation =
        location === "All" ||
        car.location === location;

      const matchesType =
        type === "All" ||
        car.type === type;

      const matchesTransmission =
        transmission === "All" ||
        car.transmission === transmission;

      const matchesFuel =
        fuel === "All" ||
        car.fuel === fuel;

      const matchesSeats =
        seats === "Any" ||
        car.seats >= Number(seats);

      const matchesPrice =
        car.pricePerDay <= price;

      const matchesRating =
        car.rating >= rating;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesTransmission &&
        matchesFuel &&
        matchesSeats &&
        matchesPrice &&
        matchesRating
      );
    });
  }, [
    query,
    location,
    type,
    transmission,
    fuel,
    seats,
    price,
    rating,
  ]);

  /* =======================================================
     FAVORITES
  ======================================================= */

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      if (current.includes(id)) {
        return current.filter(
          (item) => item !== id
        );
      }

      return [...current, id];
    });
  };

  /* =======================================================
     COMPARE
  ======================================================= */

  const toggleCompare = (id) => {
    setCompare((current) => {
      if (current.includes(id)) {
        return current.filter(
          (item) => item !== id
        );
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, id];
    });
  };

  /* =======================================================
     ADD BOOKING
  ======================================================= */

  const addBooking = (booking) => {
    setBookings((current) => [
      booking,
      ...current,
    ]);
  };

  /* =======================================================
     REMOVE BOOKING
  ======================================================= */

  const removeBooking = (bookingId) => {
    setBookings((current) =>
      current.filter(
        (booking) =>
          booking.id !== bookingId
      )
    );
  };

  /* =======================================================
     CLEAR ALL BOOKINGS
  ======================================================= */

  const clearAllBookings = () => {
    setBookings([]);
  };

  /* =======================================================
     RESET FILTERS
  ======================================================= */

  const resetFilters = () => {
    setQuery("");
    setLocation("All");
    setType("All");
    setTransmission("All");
    setFuel("All");
    setSeats("Any");
    setPrice(10000);
    setRating(0);
  };

  /* =======================================================
     UI
  ======================================================= */

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* ===================================================
          HEADER
      =================================================== */}

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-blue-500 text-2xl font-black text-white shadow-lg shadow-violet-200 transition duration-300 hover:scale-105">
              CR
            </div>

            <div>
              <h1 className="text-lg font-black text-slate-900">
                Car Rental
              </h1>

              <p className="text-xs font-semibold text-slate-500">
                Premium Car Rental
              </p>
            </div>

          </div>

          {/* Header right */}

          <div className="flex items-center gap-3 sm:gap-6">

            <span className="hidden rounded-full bg-violet-50 px-3 py-1.5 text-sm font-bold text-violet-700 sm:block">
              🇮🇳 India
            </span>

            <span className="hidden text-sm font-bold text-slate-500 md:block">
              {bookings.length} bookings
            </span>

            <button className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-200">
              Sign in
            </button>

          </div>

        </div>

      </header>

      {/* ===================================================
          HERO
      =================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-blue-600 to-cyan-500">

        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-white/10" />

        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

          <div className="max-w-3xl text-left">

            <div className="mb-5 inline-flex animate-pulse items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-black text-white shadow-lg backdrop-blur">
              🚗
              <span>
                500+ premium rides available
              </span>
            </div>

            <h2 className="text-left text-4xl font-black leading-tight tracking-tight text-white drop-shadow-[0_3px_5px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-6xl">

              Find your

              <br />

              <span className="text-yellow-300 drop-shadow-[0_3px_4px_rgba(0,0,0,0.4)]">
                perfect ride.
              </span>

            </h2>

            <p className="mt-6 max-w-2xl text-left text-base font-medium leading-7 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] sm:text-lg lg:text-xl">
              Discover comfortable, reliable and stylish
              cars for your next adventure. Book your ride
              in seconds.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <HeroBadge>
                🚗 Easy booking
              </HeroBadge>

              <HeroBadge>
                💳 Clear pricing
              </HeroBadge>

              <HeroBadge>
                🛡️ Trusted cars
              </HeroBadge>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================================
          MAIN
      =================================================== */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">

          {/* =================================================
              LEFT
          ================================================= */}

          <section>

            <div className="mb-6">

              <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">
                Search & Filter
              </p>

              <h2 className="mt-1 text-3xl font-black text-slate-900">
                Find your ride
              </h2>

              <p className="mt-2 text-slate-500">
                Choose the perfect car for your trip.
              </p>

            </div>

            {/* FILTER BOX */}

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70">

              <div className="grid gap-4 md:grid-cols-3">

                {/* Search */}

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-600">
                    Search
                  </label>

                  <div className="relative">

                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                      🔎
                    </span>

                    <input
                      type="text"
                      placeholder="Search cars..."
                      value={query}
                      onChange={(e) =>
                        setQuery(e.target.value)
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 font-medium outline-none transition duration-300 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
                    />

                  </div>

                </div>

                <DateInput
                  label="Pickup date"
                  value={pickup}
                  onChange={setPickup}
                />

                <DateInput
                  label="Drop-off date"
                  value={dropoff}
                  onChange={setDropoff}
                />

              </div>

              {/* FILTER SELECTS */}

              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">

                <SelectBox
                  value={location}
                  onChange={setLocation}
                  options={[
                    "All",
                    "Chennai",
                    "Bengaluru",
                    "Hyderabad",
                    "Pune",
                    "Goa",
                    "Mumbai",
                  ]}
                />

                <SelectBox
                  value={type}
                  onChange={setType}
                  options={[
                    "All",
                    "Hatchback",
                    "Sedan",
                    "SUV",
                  ]}
                />

                <SelectBox
                  value={transmission}
                  onChange={setTransmission}
                  options={[
                    "All",
                    "Automatic",
                    "Manual",
                  ]}
                />

                <SelectBox
                  value={fuel}
                  onChange={setFuel}
                  options={[
                    "All",
                    "Petrol",
                    "Diesel",
                    "EV",
                  ]}
                />

                <SelectBox
                  value={seats}
                  onChange={setSeats}
                  options={[
                    "Any",
                    "4",
                    "5",
                    "6",
                    "7",
                  ]}
                />

              </div>

              {/* PRICE */}

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-violet-50 via-blue-50 to-cyan-50 p-5">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm font-bold text-slate-500">
                      Maximum price per day
                    </p>

                    <p className="mt-1 text-2xl font-black text-violet-700">
                      {formatINR(price)}
                    </p>

                  </div>

                  <span className="text-sm font-bold text-slate-400">
                    ₹2,000 – ₹10,000
                  </span>

                </div>

                <input
                  type="range"
                  min="2000"
                  max="10000"
                  step="100"
                  value={price}
                  onChange={(e) =>
                    setPrice(
                      Number(e.target.value)
                    )
                  }
                  className="mt-5 h-2 w-full cursor-pointer accent-violet-600"
                />

              </div>

              {/* RATING */}

              <div className="mt-5 flex flex-wrap items-center gap-2">

                <span className="mr-2 text-sm font-bold text-slate-500">
                  Rating
                </span>

                {[0, 4, 4.5, 4.7].map(
                  (value) => (
                    <button
                      key={value}
                      onClick={() =>
                        setRating(value)
                      }
                      className={`rounded-xl px-4 py-2 text-sm font-black transition duration-300 ${
                        rating === value
                          ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-200"
                          : "bg-slate-100 text-slate-600 hover:-translate-y-0.5 hover:bg-violet-50 hover:text-violet-700"
                      }`}
                    >
                      {value === 0
                        ? "All"
                        : `★ ${value}+`}
                    </button>
                  )
                )}

                <button
                  onClick={resetFilters}
                  className="ml-auto rounded-xl bg-slate-900 px-5 py-2 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:bg-violet-700"
                >
                  Reset
                </button>

              </div>

            </div>

            {/* CAR LIST */}

            <div className="mt-8">

              <div className="mb-5 flex items-end justify-between">

                <div>

                  <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">
                    Explore
                  </p>

                  <h2 className="mt-1 text-2xl font-black text-slate-900">
                    Available cars
                  </h2>

                </div>

                <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-black text-violet-700">
                  {filteredCars.length} cars
                </span>

              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {filteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    pickup={pickup}
                    dropoff={dropoff}
                    favorite={favorites.includes(
                      car.id
                    )}
                    compare={compare.includes(
                      car.id
                    )}
                    onToggleFav={() =>
                      toggleFavorite(car.id)
                    }
                    onToggleCompare={() =>
                      toggleCompare(car.id)
                    }
                    onBooked={addBooking}
                  />
                ))}

              </div>

              {filteredCars.length === 0 && (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

                  <div className="text-5xl">
                    🚘
                  </div>

                  <h3 className="mt-4 text-xl font-black">
                    No cars found
                  </h3>

                  <p className="mt-2 text-slate-500">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 font-bold text-white transition hover:bg-violet-700"
                  >
                    Reset filters
                  </button>

                </div>
              )}

            </div>

          </section>

          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="h-fit lg:sticky lg:top-24">

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">

              <div className="bg-gradient-to-r from-violet-700 to-blue-600 p-5 text-white">

                <p className="text-xs font-black uppercase tracking-widest text-violet-100">
                  Your list
                </p>

                <div className="mt-1 flex items-center justify-between">

                  <h2 className="text-2xl font-black">
                    Compare
                  </h2>

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-xl backdrop-blur">
                    ⚖️
                  </div>

                </div>

                <p className="mt-2 text-sm text-violet-100">
                  Select up to 3 cars to compare.
                </p>

              </div>

              <div className="p-5">

                {compare.length === 0 && (
                  <div className="rounded-2xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                    Select up to 3 cars to compare.
                  </div>
                )}

                <div className="space-y-3">

                  {compare.map((id) => {

                    const car = CARS.find(
                      (item) =>
                        item.id === id
                    );

                    if (!car) return null;

                    return (
                      <div
                        key={id}
                        className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3"
                      >

                        <img
                          src={car.image}
                          alt={`${car.brand} ${car.model}`}
                          className="h-14 w-20 rounded-xl object-cover"
                        />

                        <div className="min-w-0 flex-1">

                          <p className="truncate text-sm font-black">
                            {car.brand}{" "}
                            {car.model}
                          </p>

                          <p className="text-xs text-slate-500">
                            {formatINR(
                              car.pricePerDay
                            )}
                            /day
                          </p>

                        </div>

                        <button
                          onClick={() =>
                            setCompare(
                              (current) =>
                                current.filter(
                                  (item) =>
                                    item !== id
                                )
                            )
                          }
                          className="text-xs font-bold text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>

                      </div>
                    );
                  })}

                </div>

                <div className="my-6 h-px bg-slate-200" />

                <h3 className="font-black">
                  ❤️ Favorites
                </h3>

                <div className="mt-3 space-y-2">

                  {favorites.length === 0 && (
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                      No favorites yet.
                    </div>
                  )}

                  {favorites.map((id) => {

                    const car = CARS.find(
                      (item) =>
                        item.id === id
                    );

                    if (!car) return null;

                    return (
                      <div
                        key={id}
                        className="rounded-xl bg-pink-50 px-3 py-2 text-sm font-bold text-pink-700"
                      >
                        ❤️ {car.brand}{" "}
                        {car.model}
                      </div>
                    );
                  })}

                </div>

                <button
                  onClick={() => {
                    setFavorites([]);
                    setCompare([]);
                  }}
                  className="mt-5 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  Clear Favorites & Compare
                </button>

              </div>

            </div>

          </aside>

        </div>

        {/* =================================================
            MY BOOKINGS
        ================================================= */}

        <section
          id="my-bookings"
          className="mt-12"
        >

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">
                Your trips
              </p>

              <h2 className="mt-1 text-3xl font-black">
                My Bookings
              </h2>

              <p className="mt-2 text-slate-500">
                Manage your booked cars here.
              </p>

            </div>

            {bookings.length > 0 && (
              <button
                onClick={clearAllBookings}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-black text-red-600 transition duration-300 hover:-translate-y-0.5 hover:bg-red-100"
              >
                🗑 Clear All Bookings
              </button>
            )}

          </div>

          {/* NO BOOKINGS */}

          {bookings.length === 0 ? (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">

              <div className="text-5xl">
                📅
              </div>

              <h3 className="mt-3 text-xl font-black">
                No bookings yet
              </h3>

              <p className="mt-2 text-slate-500">
                Choose a car above and click Book Now.
              </p>

            </div>

          ) : (

            <div className="space-y-4">

              {bookings.map((booking) => (

                <BookingItem
                  key={booking.id}
                  booking={booking}
                  onRemove={() =>
                    removeBooking(
                      booking.id
                    )
                  }
                />

              ))}

            </div>

          )}

        </section>

      </main>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="mt-16 bg-slate-950 px-4 py-10 text-center">

        <div className="mx-auto max-w-7xl">

          <p className="text-lg font-black text-white">
            Car Rental
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Premium cars. Simple booking. Better journeys.
          </p>

        </div>

      </footer>

    </div>
  );
}

/* =========================================================
   HERO BADGE
========================================================= */

function HeroBadge({ children }) {
  return (
    <div className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-black text-white shadow backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/25 hover:shadow-xl">
      {children}
    </div>
  );
}

/* =========================================================
   DATE INPUT
========================================================= */

function DateInput({
  label,
  value,
  onChange,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold text-slate-600">
        {label}
      </label>

      <input
        type="date"
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none transition duration-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
      />

    </div>
  );
}

/* =========================================================
   SELECT BOX
========================================================= */

function SelectBox({
  value,
  onChange,
  options,
}) {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-700 outline-none transition duration-300 hover:border-violet-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
    >

      {options.map((option) => (
        <option
          key={option}
          value={option}
        >
          {option}
        </option>
      ))}

    </select>
  );
}

/* =========================================================
   CAR CARD
========================================================= */

function CarCard({
  car,
  pickup,
  dropoff,
  favorite,
  compare,
  onToggleFav,
  onToggleCompare,
  onBooked,
}) {
  const [showBooking, setShowBooking] =
    useState(false);

  const days =
    pickup && dropoff
      ? daysBetween(
          pickup,
          dropoff
        )
      : 1;

  const estimatedTotal =
    days * car.pricePerDay;

  return (
    <>
      <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-200/50">

        {/* IMAGE */}

        <div className="relative h-52 overflow-hidden">

          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-violet-700 shadow">
            {car.type}
          </span>

          <button
            onClick={onToggleFav}
            aria-label="Toggle favorite"
            className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-xl shadow-lg transition duration-300 hover:scale-110 ${
              favorite
                ? "bg-pink-500 text-white"
                : "bg-white/90 text-slate-500"
            }`}
          >
            {favorite ? "♥" : "♡"}
          </button>

          <div className="absolute bottom-3 left-3 text-white">

            <p className="text-lg font-black">
              {car.brand} {car.model}
            </p>

            <p className="text-xs font-medium text-white/90">
              📍 {car.location}
            </p>

          </div>

        </div>

        {/* CONTENT */}

        <div className="p-4">

          <div className="flex items-start justify-between gap-3">

            <div>

              <p className="text-sm font-bold text-slate-500">
                {car.transmission} ·{" "}
                {car.fuel}
              </p>

              <p className="mt-1 text-sm font-bold text-slate-500">
                👥 {car.seats} seats
              </p>

            </div>

            <div className="text-right">

              <p className="text-xl font-black text-violet-700">
                {formatINR(
                  car.pricePerDay
                )}
              </p>

              <p className="text-xs font-bold text-slate-400">
                per day
              </p>

            </div>

          </div>

          {/* FEATURES */}

          <div className="mt-4 flex flex-wrap gap-1.5">

            {car.features.map(
              (feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600"
                >
                  {feature}
                </span>
              )
            )}

          </div>

          {/* RATING */}

          <div className="mt-4 flex items-center justify-between">

            <span className="font-black text-amber-500">
              ★ {car.rating}
            </span>

            <span className="text-xs font-medium text-slate-400">
              {days} day(s)
            </span>

          </div>

          {/* ACTIONS */}

          <div className="mt-4 flex gap-2">

            <button
              onClick={onToggleCompare}
              className={`flex-1 rounded-xl px-3 py-2.5 text-xs font-black transition duration-300 ${
                compare
                  ? "bg-violet-100 text-violet-700"
                  : "bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              {compare
                ? "✓ Comparing"
                : "⚖ Compare"}
            </button>

            <button
              onClick={() =>
                setShowBooking(true)
              }
              className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-3 py-2.5 text-sm font-black text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-0.5 hover:from-violet-700 hover:to-blue-700"
            >
              Book Now
            </button>

          </div>

          <p className="mt-3 text-center text-xs font-medium text-slate-400">

            Estimated total:{" "}

            <span className="font-black text-slate-600">
              {formatINR(
                estimatedTotal
              )}
            </span>

          </p>

        </div>

      </article>

      {showBooking && (
        <BookingModal
          car={car}
          pickup={pickup}
          dropoff={dropoff}
          onClose={() =>
            setShowBooking(false)
          }
          onBooked={(booking) => {
            onBooked(booking);
            setShowBooking(false);
          }}
        />
      )}
    </>
  );
}

/* =========================================================
   BOOKING MODAL
========================================================= */

function BookingModal({
  car,
  pickup,
  dropoff,
  onClose,
  onBooked,
}) {
  const [pick, setPick] =
    useState(pickup || "");

  const [drop, setDrop] =
    useState(dropoff || "");

  const [bookingLocation, setBookingLocation] =
    useState(car.location);

  const [selectedExtras, setSelectedExtras] =
    useState([]);

  const [driver, setDriver] =
    useState(false);

  const days =
    pick && drop
      ? daysBetween(pick, drop)
      : 1;

  const extrasPerDay =
    selectedExtras.reduce(
      (total, id) => {
        const extra = EXTRAS.find(
          (item) =>
            item.id === id
        );

        return (
          total +
          (extra?.pricePerDay || 0)
        );
      },
      0
    );

  const driverPerDay =
    driver ? 1500 : 0;

  const total =
    days *
    (car.pricePerDay +
      extrasPerDay +
      driverPerDay);

  const toggleExtra = (id) => {
    setSelectedExtras(
      (current) =>
        current.includes(id)
          ? current.filter(
              (item) => item !== id
            )
          : [...current, id]
    );
  };

  const confirmBooking = () => {
    const today =
      new Date()
        .toISOString()
        .slice(0, 10);

    const tomorrow =
      new Date(
        Date.now() + 86400000
      )
        .toISOString()
        .slice(0, 10);

    const finalPickup =
      pick || today;

    const finalDropoff =
      drop || tomorrow;

    const booking = {
      id: `${car.id}-${Date.now()}`,
      carId: car.id,
      brand: car.brand,
      model: car.model,
      image: car.image,
      pickup: finalPickup,
      dropoff: finalDropoff,
      location: bookingLocation,
      extras: selectedExtras,
      driver,
      days: daysBetween(
        finalPickup,
        finalDropoff
      ),
      total,
    };

    onBooked(booking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >

      <div
        className="my-8 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        {/* HEADER */}

        <div className="relative overflow-hidden bg-gradient-to-r from-violet-700 to-blue-600 p-6 text-white">

          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-violet-100">
                Booking
              </p>

              <h2 className="mt-1 text-2xl font-black">
                {car.brand}{" "}
                {car.model}
              </h2>

              <p className="mt-1 text-sm text-violet-100">
                {car.location} ·{" "}
                {car.type}
              </p>

            </div>

            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl transition hover:bg-white/25"
            >
              ×
            </button>

          </div>

        </div>

        {/* BODY */}

        <div className="p-5 sm:p-6">

          {/* DATES */}

          <div className="grid gap-4 sm:grid-cols-2">

            <DateInput
              label="Pickup date"
              value={pick}
              onChange={setPick}
            />

            <DateInput
              label="Drop-off date"
              value={drop}
              onChange={setDrop}
            />

          </div>

          {/* LOCATION */}

          <div className="mt-4">

            <label className="mb-2 block text-sm font-bold text-slate-600">
              Pickup location
            </label>

            <select
              value={bookingLocation}
              onChange={(e) =>
                setBookingLocation(
                  e.target.value
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            >

              {[
                "Chennai",
                "Bengaluru",
                "Hyderabad",
                "Pune",
                "Goa",
                "Mumbai",
              ].map((city) => (
                <option
                  key={city}
                  value={city}
                >
                  {city}
                </option>
              ))}

            </select>

          </div>

          {/* EXTRAS */}

          <div className="mt-6">

            <h3 className="text-lg font-black">
              Add extras
            </h3>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">

              {EXTRAS.map((extra) => {

                const selected =
                  selectedExtras.includes(
                    extra.id
                  );

                return (
                  <label
                    key={extra.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition duration-300 ${
                      selected
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-300"
                    }`}
                  >

                    <div>

                      <p className="font-bold">
                        {extra.label}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatINR(
                          extra.pricePerDay
                        )}
                        /day
                      </p>

                    </div>

                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() =>
                        toggleExtra(
                          extra.id
                        )
                      }
                      className="h-5 w-5 accent-violet-600"
                    />

                  </label>
                );
              })}

              {/* DRIVER */}

              <label
                className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition duration-300 ${
                  driver
                    ? "border-violet-500 bg-violet-50"
                    : "border-slate-200 hover:border-violet-300"
                }`}
              >

                <div>

                  <p className="font-bold">
                    Chauffeur Driver
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    ₹1,500/day
                  </p>

                </div>

                <input
                  type="checkbox"
                  checked={driver}
                  onChange={() =>
                    setDriver(
                      (value) => !value
                    )
                  }
                  className="h-5 w-5 accent-violet-600"
                />

              </label>

            </div>

          </div>

          {/* SUMMARY */}

          <div className="mt-6 rounded-2xl bg-slate-50 p-5">

            <div className="flex justify-between py-1 text-sm">

              <span className="text-slate-500">
                Rental ({days} day
                {days !== 1 ? "s" : ""})
              </span>

              <span className="font-bold">
                {formatINR(
                  car.pricePerDay *
                    days
                )}
              </span>

            </div>

            {extrasPerDay > 0 && (
              <div className="flex justify-between py-1 text-sm">

                <span className="text-slate-500">
                  Extras
                </span>

                <span className="font-bold">
                  {formatINR(
                    extrasPerDay *
                      days
                  )}
                </span>

              </div>
            )}

            {driver && (
              <div className="flex justify-between py-1 text-sm">

                <span className="text-slate-500">
                  Chauffeur
                </span>

                <span className="font-bold">
                  {formatINR(
                    1500 * days
                  )}
                </span>

              </div>
            )}

            <div className="my-3 h-px bg-slate-200" />

            <div className="flex items-center justify-between">

              <span className="text-lg font-black">
                Total
              </span>

              <span className="text-2xl font-black text-violet-700">
                {formatINR(total)}
              </span>

            </div>

          </div>

          {/* BUTTONS */}

          <div className="mt-6 flex gap-3">

            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-bold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              onClick={confirmBooking}
              className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 font-black text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-0.5 hover:from-violet-700 hover:to-blue-700"
            >
              Confirm Booking
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   BOOKING ITEM
========================================================= */

function BookingItem({
  booking,
  onRemove,
}) {
  return (
    <div className="group flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center">

      {/* IMAGE */}

      <img
        src={booking.image}
        alt={`${booking.brand} ${booking.model}`}
        className="h-32 w-full rounded-2xl object-cover sm:h-24 sm:w-40"
      />

      {/* INFO */}

      <div className="flex-1">

        <div className="flex flex-wrap items-center gap-2">

          <h3 className="text-lg font-black text-slate-900">
            {booking.brand}{" "}
            {booking.model}
          </h3>

          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-black text-emerald-700">
            Booked
          </span>

        </div>

        <p className="mt-1 text-sm font-medium text-slate-500">
          📅 {booking.pickup} →{" "}
          {booking.dropoff}
        </p>

        <p className="mt-1 text-sm font-medium text-slate-500">
          📍 {booking.location} ·{" "}
          {booking.days} day
          {booking.days !== 1
            ? "s"
            : ""}
        </p>

        {booking.driver && (
          <p className="mt-1 text-xs font-bold text-violet-600">
            🚘 Chauffeur included
          </p>
        )}

      </div>

      {/* TOTAL */}

      <div className="rounded-2xl bg-violet-50 p-4 sm:min-w-[145px]">

        <p className="text-xs font-bold uppercase text-slate-400">
          Total
        </p>

        <p className="text-xl font-black text-violet-700">
          {formatINR(
            booking.total
          )}
        </p>

      </div>

      {/* REMOVE */}

      <button
        onClick={onRemove}
        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-black text-red-600 transition duration-300 hover:-translate-y-0.5 hover:bg-red-100 hover:text-red-700 sm:self-center"
      >
        🗑 Remove
      </button>

    </div>
  );
}