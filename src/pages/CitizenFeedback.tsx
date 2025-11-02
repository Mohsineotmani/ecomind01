import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Home, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: number;
  text: string;
  emotion: "angry" | "sad" | "happy" | "neutral";
  timestamp: string;
}

const emotionEmojis = {
  angry: "😡",
  sad: "😢",
  happy: "🙂",
  neutral: "😐",
};

const emotionPriority = {
  angry: 1,
  sad: 2,
  neutral: 3,
  happy: 4,
};

export default function CitizenFeedback() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      text: "The trash on Main Street hasn't been collected in days!",
      emotion: "angry",
      timestamp: new Date(Date.now() - 3600000).toLocaleString(),
    },
    {
      id: 2,
      text: "Thank you for the quick response yesterday.",
      emotion: "happy",
      timestamp: new Date(Date.now() - 7200000).toLocaleString(),
    },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const detectEmotion = (text: string): "angry" | "sad" | "happy" | "neutral" => {
    const lowerText = text.toLowerCase();
    
    // Simple keyword-based emotion detection
    const angryKeywords = ["angry", "hate", "terrible", "worst", "disgusting", "unacceptable", "days", "never"];
    const sadKeywords = ["sad", "disappointed", "unfortunate", "sorry", "wish"];
    const happyKeywords = ["thank", "great", "excellent", "wonderful", "appreciate", "good", "clean"];
    
    const hasAngryWords = angryKeywords.some(word => lowerText.includes(word));
    const hasSadWords = sadKeywords.some(word => lowerText.includes(word));
    const hasHappyWords = happyKeywords.some(word => lowerText.includes(word));
    
    if (hasAngryWords) return "angry";
    if (hasSadWords) return "sad";
    if (hasHappyWords) return "happy";
    return "neutral";
  };

  const handleSubmit = async () => {
    if (!comment.trim()) {
      toast({
        title: "Error",
        description: "Please enter a comment",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call for emotion detection
    setTimeout(() => {
      const emotion = detectEmotion(comment);
      const newComment: Comment = {
        id: comments.length + 1,
        text: comment,
        emotion,
        timestamp: new Date().toLocaleString(),
      };

      setComments((prev) => [newComment, ...prev]);
      setComment("");
      setIsSubmitting(false);

      toast({
        title: "Feedback Submitted",
        description: `Emotion detected: ${emotion} ${emotionEmojis[emotion]}`,
      });
    }, 1000);
  };

  const sortedComments = [...comments].sort(
    (a, b) => emotionPriority[a.emotion] - emotionPriority[b.emotion]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary p-4 shadow-eco">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-6 w-6 text-primary-foreground" />
            <h1 className="text-2xl font-bold text-primary-foreground">Citizen Feedback</h1>
          </div>
          <Link to="/">
            <Button variant="secondary" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto p-4 max-w-4xl space-y-6">
        {/* Feedback Form */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Report a Cleanliness Issue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe the issue you'd like to report..."
                className="min-h-[120px]"
              />
            </div>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              variant="hero"
              className="w-full sm:w-auto"
            >
              <Send className="h-4 w-4 mr-2" />
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </Button>
          </CardContent>
        </Card>

        {/* Comments List */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <p className="text-sm text-muted-foreground">
              Sorted by urgency (angry issues first)
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedComments.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No feedback yet. Be the first to report!
                </p>
              ) : (
                sortedComments.map((c) => (
                  <div
                    key={c.id}
                    className={`p-4 rounded-lg border-l-4 ${
                      c.emotion === "angry"
                        ? "bg-destructive/10 border-destructive"
                        : c.emotion === "sad"
                        ? "bg-muted border-muted-foreground"
                        : c.emotion === "happy"
                        ? "bg-primary-lighter border-primary"
                        : "bg-secondary border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-sm mb-2">{c.text}</p>
                        <p className="text-xs text-muted-foreground">{c.timestamp}</p>
                      </div>
                      <div className="text-2xl" title={c.emotion}>
                        {emotionEmojis[c.emotion]}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
