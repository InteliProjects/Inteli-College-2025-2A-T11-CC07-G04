import React from 'react';
import { Music, Theater, Trophy, Palette, Mic, Star, BookOpen, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CategoryCard from '@/components/ui/CategoryCard';

const CategoriesSection = () => {
  const categories = [
    {
      title: 'Música',
      description: '1.243 Eventos • 8 Segmentos',
      icon: Music,
      gradient: 'from-brand-blue to-purple-600'
    },
    {
      title: 'Teatro',
      description: '567 Eventos • 12 Segmentos',
      icon: Theater,
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      title: 'Esports',
      description: '234 Eventos • 5 Segmentos',
      icon: Trophy,
      gradient: 'from-green-600 to-blue-600'
    },
    {
      title: 'Cultura',
      description: '1.089 Eventos • 15 Segmentos',
      icon: Palette,
      gradient: 'from-pink-600 to-red-600'
    },
    {
      title: 'Arte',
      description: '1.789 Eventos • 9 Segmentos',
      icon: Mic,
      gradient: 'from-orange-600 to-yellow-600'
    },
    {
      title: 'Festivais',
      description: '1.567 Eventos • 11 Segmentos',
      icon: Star,
      gradient: 'from-teal-600 to-green-600'
    },
    {
      title: 'Educação',
      description: '2.345 Eventos • 20 Segmentos',
      icon: BookOpen,
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      title: 'Networking',
      description: '890 Eventos • 7 Segmentos',
      icon: Users,
      gradient: 'from-cyan-600 to-blue-600'
    }
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Categorias Populares
          </h2>
          <Button variant="outline" size="sm">
            Ver Todas →
          </Button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              description={category.description}
              icon={category.icon}
              gradient={category.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;