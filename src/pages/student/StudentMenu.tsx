import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { categories, menuItems } from '@/data/mockData';
import MenuCard from '@/components/student/MenuCard';

const StudentMenu = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl text-foreground mb-1">Our Menu</h1>
        <p className="text-muted-foreground text-sm">Find your favorite food 🍔</p>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 rounded-2xl bg-secondary border-0 text-base font-medium placeholder:text-muted-foreground/60"
          />
        </div>
        <Button variant="secondary" size="icon" className="w-14 h-14 rounded-2xl">
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl whitespace-nowrap transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                : 'bg-secondary text-foreground hover:bg-secondary/80 border border-border/50'
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            <span className="font-semibold text-sm">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-medium">
          {filteredItems.length} items found
        </p>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <p className="font-display font-bold text-foreground mb-2">No items found</p>
          <p className="text-muted-foreground text-sm">Try a different search term</p>
        </div>
      )}
    </div>
  );
};

export default StudentMenu;
