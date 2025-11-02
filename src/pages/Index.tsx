import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, MessageSquare, Leaf, Map, Bot } from "lucide-react";
import heroImage from "@/assets/hero-eco.jpg";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 flex justify-center">
            <Leaf className="h-16 w-16 text-primary-foreground" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            EcoMind Smart Collect
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Clean Smarter, Live Greener
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/driver-dashboard">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                <Truck className="h-5 w-5 mr-2" />
                Driver Dashboard
              </Button>
            </Link>
            <Link to="/citizen-feedback">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                <MessageSquare className="h-5 w-5 mr-2" />
                Citizen Space
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Our Smart Services</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Driver Service */}
            <Card className="shadow-card hover:shadow-eco transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-primary-lighter rounded-lg flex items-center justify-center mb-4">
                  <Map className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Smart Collection Routes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  IoT sensors detect full bins in real-time. Our intelligent routing system 
                  calculates the most efficient collection path, saving time and fuel.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Real-time bin fill level monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Optimized routes with OpenRouteService API</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Interactive map visualization</span>
                  </li>
                </ul>
                <Link to="/driver-dashboard">
                  <Button variant="outline" className="mt-4 w-full">
                    Access Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Citizen Service */}
            <Card className="shadow-card hover:shadow-eco transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-primary-lighter rounded-lg flex items-center justify-center mb-4">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">AI-Powered Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  Report cleanliness issues and our AI instantly analyzes sentiment to 
                  prioritize urgent problems. Your voice helps keep our streets clean.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Emotion detection with AI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Automatic priority sorting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Community-driven cleanliness</span>
                  </li>
                </ul>
                <Link to="/citizen-feedback">
                  <Button variant="outline" className="mt-4 w-full">
                    Submit Feedback
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-primary py-8 mt-16">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Leaf className="h-8 w-8 text-primary-foreground" />
          </div>
          <p className="text-primary-foreground/90 text-sm">
            © 2025 EcoMind Smart Collect. Building a cleaner, greener future.
          </p>
        </div>
      </footer>
    </div>
  );
}
