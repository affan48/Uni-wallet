import { Plus, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MenuItem } from '@/data/mockData';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard = ({ item }: MenuCardProps) => {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item);
    toast.success(`${item.name} added to cart`, {
      icon: '🛒',
    });
  };

  return (
    <div className="group bg-card rounded-2xl border border-border/40 overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {!item.available && (
          <div className="absolute inset-0 bg-foreground/80 flex items-center justify-center backdrop-blur-sm">
            <span className="text-sm font-semibold text-white">Sold Out</span>
          </div>
        )}
        {/* Time Badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-semibold text-foreground shadow-md">
          <Clock className="w-3 h-3" />
          {item.preparationTime}m
        </div>
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/90 text-xs font-bold text-white shadow-md">
          <Star className="w-3 h-3 fill-current" />
          4.8
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-foreground mb-1 line-clamp-1">{item.name}</h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2 leading-relaxed">{item.description}</p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display font-extrabold text-lg text-primary">
              Rs. {item.price}
            </span>
          </div>
          <Button
            variant="accent"
            size="icon"
            onClick={handleAdd}
            disabled={!item.available}
            className="rounded-xl w-10 h-10 shadow-lg"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
