import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  priceRange: string;
  features: string[];
  isPrimary?: boolean;
}

export const ServiceCard = ({ icon, title, description, priceRange, features, isPrimary }: ServiceCardProps) => {
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
      isPrimary 
        ? 'bg-gradient-to-br from-netspark-navy to-netspark-navy/90 text-white border-netspark-orange' 
        : 'bg-white hover:bg-gradient-to-br hover:from-white hover:to-netspark-light-gray'
    }`}>
      {isPrimary && (
        <Badge className="absolute top-4 right-4 bg-netspark-orange text-white border-0">
          Primary Service
        </Badge>
      )}
      
      <div className="p-8">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
          isPrimary ? 'bg-netspark-orange/20' : 'bg-netspark-navy/10'
        }`}>
          <div className={isPrimary ? 'text-netspark-orange' : 'text-netspark-navy'}>
            {icon}
          </div>
        </div>
        
        <h3 className={`text-2xl font-bold mb-3 ${isPrimary ? 'text-white' : 'text-netspark-navy'}`}>
          {title}
        </h3>
        
        <p className={`text-base mb-6 leading-relaxed ${
          isPrimary ? 'text-white/90' : 'text-muted-foreground'
        }`}>
          {description}
        </p>
        
        <div className="mb-6">
          <div className={`text-3xl font-bold ${isPrimary ? 'text-netspark-orange' : 'text-netspark-navy'}`}>
            {priceRange}
          </div>
          <div className={`text-sm ${isPrimary ? 'text-white/80' : 'text-muted-foreground'}`}>
            Starting prices in INR
          </div>
        </div>
        
        <div className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                isPrimary ? 'bg-netspark-orange' : 'bg-netspark-navy'
              }`} />
              <span className={`text-sm ${isPrimary ? 'text-white/90' : 'text-foreground'}`}>
                {feature}
              </span>
            </div>
          ))}
        </div>
        
        <Button 
          className={isPrimary 
            ? 'w-full bg-netspark-orange hover:bg-netspark-orange/90 text-white border-0' 
            : 'w-full bg-netspark-navy hover:bg-netspark-navy/90 text-white border-0'
          }
        >
          Get Quote
        </Button>
      </div>
    </Card>
  );
};