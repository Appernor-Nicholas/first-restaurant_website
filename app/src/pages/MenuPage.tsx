import React, { useMemo, useState } from 'react';

type Category = 'all' | 'appetizers' | 'entrees' | 'desserts' | 'beverages';

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'appetizers', label: 'Appetizers' },
  { key: 'entrees', label: 'Entrees' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'beverages', label: 'Beverages' },
];

const menuItems: {
  id: string;
  category: Exclude<Category, 'all'>;
  title: string;
  desc: string;
  price: string;
  img: string;
}[] = [
  {
    id: 'oyster',
    category: 'appetizers',
    title: 'Oyster Selection',
    desc: 'Fresh oysters from the finest beds, served with champagne mignonette',
    price: '$28',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'foie',
    category: 'appetizers',
    title: 'Foie Gras Terrine',
    desc: 'Silky foie gras with brioche and fig jam compote',
    price: '$42',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'scallops',
    category: 'appetizers',
    title: 'Pan-Seared Scallops',
    desc: 'Diver scallops with truffle and saffron beurre blanc',
    price: '$36',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'ribeye',
    category: 'entrees',
    title: 'Prime Ribeye Steak',
    desc: '28oz dry-aged ribeye with roasted vegetables and red wine reduction',
    price: '$68',
    img: 'https://images.unsplash.com/photo-1546068901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'lobster',
    category: 'entrees',
    title: 'Whole Maine Lobster',
    desc: 'Poached lobster with champagne sauce and asparagus',
    price: '$72',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'duck',
    category: 'entrees',
    title: "Duck Breast à l'Orange",
    desc: 'Perfectly seared duck with orange gastrique and seasonal vegetables',
    price: '$54',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  },
  {
    id: 'souffle',
    category: 'desserts',
    title: 'Chocolate Soufflé',
    desc: 'Dark chocolate soufflé with vanilla crème anglaise and gold leaf',
    price: '$18',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  },
  {
    id: 'brulee',
    category: 'desserts',
    title: 'Vanilla Crème Brûlée',
    desc: 'Silky vanilla custard with torched caramelized sugar crust',
    price: '$14',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  },
  {
    id: 'tart',
    category: 'desserts',
    title: 'Seasonal Fruit Tart',
    desc: 'Crispy pastry with pastry cream and fresh berries',
    price: '$16',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  },
  {
    id: 'dmp',
    category: 'beverages',
    title: 'Dom Pérignon 2012',
    desc: 'Prestigious champagne with notes of caramel and honey',
    price: '$180',
    img: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop',
  },
  {
    id: 'lafite',
    category: 'beverages',
    title: 'Château Lafite Rothschild',
    desc: 'Elegant Bordeaux with complex fruit notes',
    price: '$250',
    img: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop',
  },
  {
    id: 'cocktail',
    category: 'beverages',
    title: 'House Signature Cocktail',
    desc: 'Crafted with premium spirits and fresh ingredients',
    price: '$22',
    img: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop',
  },
];

export function MenuPage() {
  const [active, setActive] = useState<Category>('all');

  const visible = useMemo(() => {
    if (active === 'all') return menuItems;
    return menuItems.filter((x) => x.category === active);
  }, [active]);

  return (
    <main>
      <section className="py-24 text-center bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-b border-[#3a3a3a]">
        <h1 className="text-[#d4af37] font-serif text-5xl mb-4">Our Menu</h1>
        <p className="text-[#b0b0b0] text-[1.2rem]">Discover our exquisite culinary offerings</p>
      </section>

      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex justify-center gap-4 mb-24 flex-wrap">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={`px-6 py-3 rounded-md border font-medium transition ${active === c.key ? 'bg-[#d4af37] text-[#1a1a1a] border-[#d4af37]' : 'bg-transparent text-[#b0b0b0] border-[#3a3a3a] hover:-translate-y-1'}`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {visible.map((item) => (
              <div
                key={item.id}
                className="border border-[rgba(212,175,55,0.1)] rounded-xl overflow-hidden bg-gradient-to-br from-[#2a2a2a]/80 to-[#1a1a1a]/80 hover:border-[#d4af37] transition cursor-pointer"
              >
                <div className="h-[250px] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.08]"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-semibold">{item.title}</h3>
                  <p className="text-[#b0b0b0] text-[0.95rem] mb-4">{item.desc}</p>
                  <p className="text-[#d4af37] text-[1.3rem] font-bold tracking-[1px]">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

