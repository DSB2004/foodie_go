import { MapPin, Navigation } from "lucide-react";

interface MapWidgetProps {
  restaurantAddress: string;
  deliveryAddress: string;
  distance: string;
}

export const MapWidget = ({
  restaurantAddress,
  deliveryAddress,
  distance,
}: MapWidgetProps) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      {/* Mock Map Display */}
      {/* <div className="relative h-48 bg-gradient-to-br from-card via-secondary to-card"> */}
      {/* Grid overlay to simulate map */}
      {/* <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div> */}

      {/* Route simulation */}
      {/* <svg className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient
              id="routeGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="hsl(var(--primary))"
                stopOpacity="0.8"
              />
              <stop
                offset="100%"
                stopColor="hsl(var(--primary))"
                stopOpacity="0.3"
              />
            </linearGradient>
          </defs>
          <path
            d="M 30 130 Q 80 100, 120 80 T 200 40"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="8,4"
            strokeLinecap="round"
          />
        </svg> */}

      {/* Restaurant Marker */}
      {/* <div className="absolute left-8 bottom-12">
          <div className="relative">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-primary/50 rounded-full blur-sm" />
          </div>
        </div> */}

      {/* Delivery Marker */}
      {/* <div className="absolute right-12 top-8">
          <div className="relative">
            <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center shadow-lg">
              <MapPin className="w-5 h-5 text-success-foreground" />
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-success/50 rounded-full blur-sm" />
          </div>
        </div> */}

      {/* Distance Badge */}
      {/* <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-border">
          <div className="flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-foreground">
              {distance}
            </span>
          </div>
        </div> */}
      {/* </div> */}

      {/* Address Info */}
      <div className="p-4 space-y-3 border-t border-border">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-0.5">Pickup</p>

            <p className="text-sm text-foreground line-clamp-1">
              {restaurantAddress}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-success" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-0.5">Delivery</p>
            <p className="text-sm text-foreground line-clamp-1">
              {deliveryAddress}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
