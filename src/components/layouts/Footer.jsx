function Footer() {
  // L1 => Data
  const columns = [
    { id: 1, title: "Company", links: ["About us", "Careers", "Blog", "Press"] },
    { id: 2, title: "Help", links: ["Help & support", "Shipping", "Returns", "Order tracking"] },
    { id: 3, title: "Account", links: ["My account", "My orders", "Favorites", "Gift cards"] },
    { id: 4, title: "Contact", links: ["Contact us", "Stores", "Instagram", "Facebook"] },
  ];

  // L3 => Logic
  // Static newsletter: no backend yet
  const handleSubscribe = (event) => {
    event.preventDefault();
    event.target.reset();
  };

  // L4 => View
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-page mx-auto px-4 py-12 flex flex-col gap-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col gap-3">
              <h3 className="text-sm font-bold">{column.title}</h3>
              <ul className="flex flex-col gap-2 text-xs text-gray-400">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row sm:items-center gap-3"
        >
          <label htmlFor="newsletter" className="text-sm font-bold">
            Subscribe to our newsletter
          </label>
          <div className="flex flex-1 max-w-md gap-2">
            <input
              id="newsletter"
              type="email"
              required
              placeholder="Your email"
              className="min-w-0 flex-1 rounded-md border border-gray-600 bg-transparent px-3 py-2 text-xs outline-none focus:border-white"
            />
            <button
              type="submit"
              className="rounded-md bg-red-off px-4 py-2 text-xs font-bold cursor-pointer"
            >
              Subscribe
            </button>
          </div>
        </form>
        <p className="border-t border-gray-600 pt-6 text-xs text-gray-400">© 2026 Luminae</p>
      </div>
    </footer>
  );
}

export default Footer;
