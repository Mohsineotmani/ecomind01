import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { Icon } from "leaflet";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Navigation, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import "leaflet/dist/leaflet.css";

// Mock data for full bins
const mockBins = [
  { id: 1, lat: 48.8566, lng: 2.3522, address: "Rue de Rivoli, Paris" },
  { id: 2, lat: 48.8606, lng: 2.3376, address: "Avenue des Champs-Élysées" },
  { id: 3, lat: 48.8529, lng: 2.3499, address: "Place de la Bastille" },
  { id: 4, lat: 48.8584, lng: 2.2945, address: "Tour Eiffel" },
];

// Custom marker icon for full bins
const fullBinIcon = new Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function DriverDashboard() {
  const [routeCoordinates, setRouteCoordinates] = useState<[number, number][]>([]);
  const [distance, setDistance] = useState<number | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const { toast } = useToast();

  const optimizeRoute = async () => {
    setIsOptimizing(true);
    
    // Simulate API call to OpenRouteService
    setTimeout(() => {
      // Create a simple route connecting all bins
      const coords: [number, number][] = mockBins.map((bin) => [bin.lat, bin.lng]);
      setRouteCoordinates(coords);
      
      // Mock distance calculation (in km)
      const mockDistance = (Math.random() * 10 + 5).toFixed(2);
      setDistance(Number(mockDistance));
      
      setIsOptimizing(false);
      toast({
        title: "Route Optimized!",
        description: `Total distance: ${mockDistance} km`,
      });
    }, 1500);
  };

  const refreshData = () => {
    toast({
      title: "Data Refreshed",
      description: "Sensor data updated successfully",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary p-4 shadow-eco">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Trash2 className="h-6 w-6 text-primary-foreground" />
            <h1 className="text-2xl font-bold text-primary-foreground">Driver Dashboard</h1>
          </div>
          <Link to="/">
            <Button variant="secondary" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trash2 className="h-5 w-5 text-primary" />
                Collection Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Full Bins</p>
                <p className="text-3xl font-bold text-primary">{mockBins.length}</p>
              </div>
              
              {distance !== null && (
                <div>
                  <p className="text-sm text-muted-foreground">Route Distance</p>
                  <p className="text-2xl font-bold text-accent">{distance} km</p>
                </div>
              )}

              <div className="space-y-2 pt-4">
                <Button
                  onClick={optimizeRoute}
                  disabled={isOptimizing}
                  variant="hero"
                  className="w-full"
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  {isOptimizing ? "Optimizing..." : "Optimize Route"}
                </Button>
                
                <Button onClick={refreshData} variant="outline" className="w-full">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bin List */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Full Bins List</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockBins.map((bin, index) => (
                  <div
                    key={bin.id}
                    className="p-2 bg-secondary rounded-lg text-sm"
                  >
                    <p className="font-medium">Bin #{index + 1}</p>
                    <p className="text-xs text-muted-foreground">{bin.address}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <div className="lg:col-span-3">
          <Card className="shadow-card h-[calc(100vh-8rem)]">
            <MapContainer
              center={[48.8566, 2.3522]}
              zoom={13}
              style={{ height: "100%", width: "100%", borderRadius: "var(--radius)" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Markers for full bins */}
              {mockBins.map((bin) => (
                <Marker key={bin.id} position={[bin.lat, bin.lng]} icon={fullBinIcon}>
                  <Popup>
                    <div className="p-2">
                      <p className="font-semibold">Full Bin Detected</p>
                      <p className="text-sm text-muted-foreground">{bin.address}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Route polyline */}
              {routeCoordinates.length > 0 && (
                <Polyline
                  positions={routeCoordinates}
                  color="#00A86B"
                  weight={4}
                  opacity={0.7}
                />
              )}
            </MapContainer>
          </Card>
        </div>
      </div>
    </div>
  );
}
