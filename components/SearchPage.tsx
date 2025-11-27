import { useState } from "react";
import { NavBar } from "./NavBar";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  MapPin,
  Star,
  Clock,
  Search as SearchIcon,
  X,
  CheckCircle2,
} from "lucide-react";
import { BookSession } from "./BookSession";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

const searchResults = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    host: "Alex Kim",
    rating: 4.9,
    location: "Waterloo, ON",
    format: "Online",
    time: "Flexible",
    description:
      "Learn the basics of HTML, CSS, and JavaScript with hands-on projects.",
    avatar: "AK",
    category: "tech",
  },
  {
    id: 2,
    title: "Photography for Beginners",
    host: "Sarah Chen",
    rating: 5.0,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Weekends",
    description:
      "Master camera settings, composition, and lighting techniques.",
    avatar: "SC",
    category: "arts",
  },
  {
    id: 3,
    title: "Spanish Conversation Practice",
    host: "Emily Rodriguez",
    rating: 4.8,
    location: "Online",
    format: "Online",
    time: "Evenings",
    description: "Practice conversational Spanish with a native speaker.",
    avatar: "ER",
    category: "language",
  },
  {
    id: 4,
    title: "Guitar Lessons - All Levels",
    host: "Mike Johnson",
    rating: 4.7,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Afternoons",
    description:
      "Learn guitar from beginner to advanced. Acoustic and electric.",
    avatar: "MJ",
    category: "music",
  },
  {
    id: 5,
    title: "Yoga & Mindfulness",
    host: "Sam Patel",
    rating: 5.0,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Mornings",
    description:
      "Beginner-friendly yoga sessions focused on flexibility and relaxation.",
    avatar: "SP",
    category: "fitness",
  },
  {
    id: 6,
    title: "Python Programming Mastery",
    host: "David Lee",
    rating: 4.9,
    location: "Waterloo, ON",
    format: "Online",
    time: "Flexible",
    description:
      "Advanced Python programming with data science and machine learning focus.",
    avatar: "DL",
    category: "tech",
  },
  {
    id: 7,
    title: "Watercolor Painting Techniques",
    host: "Maria Garcia",
    rating: 4.8,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Weekends",
    description:
      "Learn watercolor painting from basic techniques to advanced compositions.",
    avatar: "MG",
    category: "arts",
  },
  {
    id: 8,
    title: "Piano Lessons for Beginners",
    host: "James Wilson",
    rating: 4.6,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Afternoons",
    description:
      "Classical and contemporary piano lessons for all skill levels.",
    avatar: "JW",
    category: "music",
  },
  {
    id: 9,
    title: "French Language Immersion",
    host: "Sophie Martin",
    rating: 5.0,
    location: "Online",
    format: "Online",
    time: "Evenings",
    description:
      "Immerse yourself in French language and culture with native speaker.",
    avatar: "SM",
    category: "language",
  },
  {
    id: 10,
    title: "CrossFit Training",
    host: "Ryan Thompson",
    rating: 4.7,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Mornings",
    description:
      "High-intensity CrossFit workouts for strength and conditioning.",
    avatar: "RT",
    category: "fitness",
  },
  {
    id: 11,
    title: "Mobile App Development",
    host: "Priya Sharma",
    rating: 4.9,
    location: "Waterloo, ON",
    format: "Online",
    time: "Flexible",
    description: "Build iOS and Android apps using React Native and Flutter.",
    avatar: "PS",
    category: "tech",
  },
  {
    id: 12,
    title: "Pottery & Ceramics Workshop",
    host: "Lisa Anderson",
    rating: 4.8,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Weekends",
    description: "Hands-on pottery making and ceramic glazing techniques.",
    avatar: "LA",
    category: "arts",
  },
  {
    id: 13,
    title: "Drumming Fundamentals",
    host: "Chris Brown",
    rating: 4.5,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Evenings",
    description:
      "Learn drumming basics, rhythm patterns, and coordination exercises.",
    avatar: "CB",
    category: "music",
  },
  {
    id: 14,
    title: "Mandarin Chinese Basics",
    host: "Wei Zhang",
    rating: 4.9,
    location: "Online",
    format: "Online",
    time: "Flexible",
    description:
      "Learn Mandarin Chinese from scratch with pronunciation and writing.",
    avatar: "WZ",
    category: "language",
  },
  {
    id: 15,
    title: "Meditation & Stress Relief",
    host: "Amanda White",
    rating: 5.0,
    location: "Waterloo, ON",
    format: "In-person",
    time: "Mornings",
    description:
      "Guided meditation sessions for stress relief and mental wellness.",
    avatar: "AW",
    category: "fitness",
  },
];

export function SearchPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("waterloo");
  const [format, setFormat] = useState("all");
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<
    (typeof searchResults)[0] | null
  >(null);
  const [profileDetailOpen, setProfileDetailOpen] = useState(false);
  const [showMatchRequestAlert, setShowMatchRequestAlert] = useState(false);
  const [sentMatchRequests, setSentMatchRequests] = useState<number[]>([]);

  // Review state
  type Review = {
    id: number;
    name: string;
    rating: number;
    date: string;
    text: string;
    timestamp: number; // For sorting by recent
  };

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: "John Doe",
      rating: 5,
      date: "2 weeks ago",
      text: "Alex is an excellent teacher! He explained complex web development concepts in a way that was easy to understand. The hands-on projects really helped solidify my understanding. Highly recommend!",
      timestamp: Date.now() - 14 * 24 * 60 * 60 * 1000, // 2 weeks ago
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 5,
      date: "1 month ago",
      text: "Great experience learning web development with Alex! He's patient, knowledgeable, and provides excellent feedback. I've learned so much and feel confident building my own projects now.",
      timestamp: Date.now() - 30 * 24 * 60 * 60 * 1000, // 1 month ago
    },
    {
      id: 3,
      name: "Mike Brown",
      rating: 4,
      date: "2 months ago",
      text: "Alex helped me transition from beginner to intermediate level. The course structure is well-organized and the practical examples are very helpful. Would definitely take another course with him!",
      timestamp: Date.now() - 60 * 24 * 60 * 60 * 1000, // 2 months ago
    },
  ]);

  const [reviewSortType, setReviewSortType] = useState<"stars" | "recent">(
    "recent"
  );
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [newReviewText, setNewReviewText] = useState("");

  const getCategoryLabel = (categoryValue: string) => {
    const categoryMap: Record<string, string> = {
      tech: "Technology",
      arts: "Arts & Crafts",
      music: "Music",
      language: "Languages",
      fitness: "Fitness & Wellness",
    };
    return categoryMap[categoryValue] || categoryValue;
  };

  const handleBookSession = (skill: (typeof searchResults)[0]) => {
    setSelectedSkill(skill);
    setBookingDialogOpen(true);
  };

  const handleSearch = () => {
    setSearchQuery(searchInput);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
  };

  const handleViewDetails = (result: (typeof searchResults)[0]) => {
    // Only show details for Alex Kim (id: 1)
    if (result.id === 1) {
      setProfileDetailOpen(true);
    }
  };

  const handleSendMatchRequest = (result: (typeof searchResults)[0]) => {
    // Add to sent requests if not already sent
    if (!sentMatchRequests.includes(result.id)) {
      setSentMatchRequests([...sentMatchRequests, result.id]);
      setShowMatchRequestAlert(true);
      // Auto-hide alert after 5 seconds
      setTimeout(() => {
        setShowMatchRequestAlert(false);
      }, 5000);
    }
  };

  const handlePostReview = () => {
    if (newReviewRating > 0 && newReviewText.trim() !== "") {
      const newReview: Review = {
        id: reviews.length + 1,
        name: "You", // Could be replaced with actual user name
        rating: newReviewRating,
        date: "Just now",
        text: newReviewText,
        timestamp: Date.now(),
      };
      setReviews([...reviews, newReview]);
      setNewReviewRating(0);
      setNewReviewText("");
      setReviewDialogOpen(false);
    }
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    if (reviewSortType === "stars") {
      return b.rating - a.rating; // Highest rating first
    } else {
      return b.timestamp - a.timestamp; // Most recent first
    }
  });

  // Filter search results based on active filters
  const filteredResults = searchResults.filter((result) => {
    // Category filter
    if (category !== "all" && result.category !== category) {
      return false;
    }

    // Location filter
    if (location !== "all") {
      if (location === "waterloo") {
        if (!result.location.includes("Waterloo")) {
          return false;
        }
      } else if (location === "near") {
        if (!result.location.includes("mi away")) {
          return false;
        }
      } else if (location === "online") {
        if (result.location !== "Online") {
          return false;
        }
      } else if (location === "sf") {
        if (!result.location.includes("San Francisco")) {
          return false;
        }
      } else if (location === "oakland") {
        if (!result.location.includes("Oakland")) {
          return false;
        }
      }
    }

    // Format filter
    if (format !== "all") {
      if (format === "online" && result.format !== "Online") {
        return false;
      }
      if (format === "inperson" && result.format !== "In-person") {
        return false;
      }
    }

    // Search query filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const searchableText =
        `${result.title} ${result.host} ${result.description}`.toLowerCase();
      if (!searchableText.includes(query)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Match Request Alert */}
      {showMatchRequestAlert && (
        <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 animate-in slide-in-from-bottom-2">
          <div className="max-w-md mx-auto">
            <Alert className="bg-[var(--tropical-teal)] border-2 border-[var(--tropical-teal)] shadow-soft-lg flex items-center gap-4 py-4 px-6">
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-2">
                  <AlertTitle className="text-white font-semibold text-lg">
                    Match Request Sent!
                  </AlertTitle>
                  <CheckCircle2 className="h-6 w-6 text-white shrink-0" />
                </div>
                <AlertDescription className="text-white/90">
                  Your match request has been successfully sent.
                </AlertDescription>
              </div>
            </Alert>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-6">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-3xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted" />
              <Input
                type="text"
                placeholder="Search for Skills"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="pl-12 py-6 text-lg"
              />
            </div>
            <Button onClick={handleSearch} className="px-8 py-6 text-lg">
              Search
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar - Filters */}
          <div className="col-span-12 lg:col-span-3">
            <div className="bg-card rounded-2xl shadow-soft p-6 space-y-6 sticky top-6 border border-border/50">
              <div>
                <h3 className="text-foreground mb-4">Filters</h3>
              </div>

              <div className="space-y-2">
                <label className="text-muted-foreground">Skill Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="arts">Arts & Crafts</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="language">Languages</SelectItem>
                    <SelectItem value="fitness">Fitness & Wellness</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-muted-foreground">Location</label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="waterloo">Waterloo, ON</SelectItem>
                    <SelectItem value="near">Near Me</SelectItem>
                    <SelectItem value="online">Online Only</SelectItem>
                    <SelectItem value="sf">San Francisco</SelectItem>
                    <SelectItem value="oakland">Oakland</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-muted-foreground">Format</label>
                <div className="flex flex-col gap-2">
                  <Button
                    variant={format === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormat("all")}
                    className="w-full"
                  >
                    All Formats
                  </Button>
                  <Button
                    variant={format === "online" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormat("online")}
                    className="w-full"
                  >
                    Online
                  </Button>
                  <Button
                    variant={format === "inperson" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormat("inperson")}
                    className="w-full"
                  >
                    In-Person
                  </Button>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setCategory("all");
                  setLocation("waterloo");
                  setFormat("all");
                  setSearchInput("");
                  setSearchQuery("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {/* Right Side - Search Results */}
          <div className="col-span-12 lg:col-span-9">
            <div className="mb-4 space-y-2">
              {searchQuery && (
                <div className="flex items-center gap-2">
                  <p className="text-muted-foreground">
                    Showing results for "{searchQuery}"
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearSearch}
                    className="h-8 px-2"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <p className="text-muted-foreground">
                {filteredResults.length} results found
              </p>
            </div>

            <div className="space-y-4">
              {filteredResults.map((result) => {
                return (
                  <div
                    key={result.id}
                    className="bg-card rounded-2xl shadow-soft p-6 hover:shadow-soft-lg hover-lift transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-foreground shrink-0">
                        {result.avatar}
                      </div>

                      <div className="flex-1">
                        <div className="mb-2">
                          <h3 className="text-foreground mb-1">
                            {result.title}
                          </h3>
                          <p className="text-muted-foreground">
                            by {result.host}
                          </p>
                        </div>

                        <p className="text-muted-foreground mb-4">
                          {result.description}
                        </p>

                        <div className="flex flex-wrap gap-3 mb-4">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{result.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{result.location}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{result.time}</span>
                          </div>
                          <Badge variant="secondary">{result.format}</Badge>
                          <Badge variant="outline">
                            {getCategoryLabel(result.category)}
                          </Badge>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleViewDetails(result)}
                          >
                            View Details
                          </Button>
                          {sentMatchRequests.includes(result.id) ? (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled
                              className="gap-2"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Request Sent
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSendMatchRequest(result)}
                            >
                              Send Match Request
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Dialog */}
      {selectedSkill && (
        <BookSession
          isOpen={bookingDialogOpen}
          onClose={() => setBookingDialogOpen(false)}
          hostName={selectedSkill.host}
          skillName={selectedSkill.title}
        />
      )}

      {/* Profile Detail Dialog */}
      <Dialog open={profileDetailOpen} onOpenChange={setProfileDetailOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto overflow-x-hidden">
          <DialogHeader>
            <DialogTitle className="text-2xl">Profile Details</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 w-full">
            {/* Profile Header */}
            <div className="flex items-start gap-6 w-full">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-2xl font-semibold shrink-0">
                AK
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Alex Kim</h2>
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">4.9</span>
                    <span className="text-muted-foreground">(127 reviews)</span>
                  </div>
                  <Badge variant="outline">Technology</Badge>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>Waterloo, ON</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Flexible Schedule</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* About Section */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-muted-foreground">
                  Experienced web developer with over 8 years of expertise in
                  building modern, responsive web applications. Specialized in
                  HTML, CSS, JavaScript, React, and Node.js. Passionate about
                  teaching and helping others learn web development fundamentals
                  through hands-on projects and real-world examples.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* Skills Section */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">
                  Skills & Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>HTML</Badge>
                  <Badge>CSS</Badge>
                  <Badge>JavaScript</Badge>
                  <Badge>React</Badge>
                  <Badge>Node.js</Badge>
                  <Badge>TypeScript</Badge>
                  <Badge>Web Design</Badge>
                  <Badge>Responsive Design</Badge>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              {/* Image Carousel */}
              <div className="w-full overflow-hidden">
                <h3 className="text-lg font-semibold mb-4">
                  Portfolio & Work Samples
                </h3>
                <Carousel className="w-full max-w-full">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 1
                        </span>
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 2
                        </span>
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 3
                        </span>
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* Session Details */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">Session Details</h3>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Format:</span>
                    <Badge variant="secondary">Online</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Schedule:</span>
                    <span>Flexible</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      Experience Level:
                    </span>
                    <span>Beginner to Advanced</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* Reviews Section */}
              <div className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Reviews</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setReviewDialogOpen(true)}
                  >
                    Create Review
                  </Button>
                </div>

                {/* Sort Buttons */}
                <div className="flex gap-2 mb-4">
                  <Button
                    size="sm"
                    variant={reviewSortType === "stars" ? "default" : "outline"}
                    onClick={() => setReviewSortType("stars")}
                  >
                    Sort by Stars
                  </Button>
                  <Button
                    size="sm"
                    variant={
                      reviewSortType === "recent" ? "default" : "outline"
                    }
                    onClick={() => setReviewSortType("recent")}
                  >
                    Sort by Recent
                  </Button>
                </div>

                <div className="space-y-4">
                  {sortedReviews.map((review) => {
                    const initials = review.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase();
                    return (
                      <div key={review.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                              {initials}
                            </div>
                            <div>
                              <p className="font-semibold">{review.name}</p>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-muted"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {review.date}
                          </span>
                        </div>
                        <p className="text-muted-foreground">{review.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-6 w-full">
              {sentMatchRequests.includes(1) ? (
                <Button className="flex-1 gap-2" disabled>
                  <CheckCircle2 className="h-4 w-4" />
                  Request Sent
                </Button>
              ) : (
                <Button
                  className="flex-1"
                  onClick={() => {
                    const alexKim = searchResults.find((r) => r.id === 1);
                    if (alexKim) {
                      setProfileDetailOpen(false);
                      handleSendMatchRequest(alexKim);
                    }
                  }}
                >
                  Send Match Request
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review for Alex Kim</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Star Rating */}
            <div>
              <label className="text-sm font-medium mb-2 block">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setNewReviewRating(rating)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`h-8 w-8 transition-colors ${
                        rating <= newReviewRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted hover:text-yellow-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Description
              </label>
              <Textarea
                placeholder="Share details about your experience"
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                className="min-h-32"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setReviewDialogOpen(false);
                  setNewReviewRating(0);
                  setNewReviewText("");
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handlePostReview}
                disabled={newReviewRating === 0 || newReviewText.trim() === ""}
              >
                Post
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
