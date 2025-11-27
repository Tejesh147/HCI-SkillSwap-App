import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Plus, X } from "lucide-react";

interface Skill {
  id: string;
  name: string;
  years: string;
}

export function AccountSetup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState<Skill[]>([
    { id: "1", name: "", years: "" },
  ]);

  const addSkill = () => {
    setSkills([...skills, { id: Date.now().toString(), name: "", years: "" }]);
  };

  const removeSkill = (id: string) => {
    if (skills.length > 1) {
      setSkills(skills.filter((skill) => skill.id !== id));
    }
  };

  const updateSkill = (id: string, field: "name" | "years", value: string) => {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-card rounded-2xl shadow-sm p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-foreground">Let's get you set up!</h1>
            <p className="text-muted-foreground">
              Tell us about your skills and expertise
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-4">
              <Label>Skills</Label>
              {skills.map((skill, index) => (
                <div key={skill.id} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <Input
                      placeholder="e.g., Web Development"
                      value={skill.name}
                      onChange={(e) =>
                        updateSkill(skill.id, "name", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="w-32">
                    <Input
                      placeholder="Years"
                      type="number"
                      min="0"
                      value={skill.years}
                      onChange={(e) =>
                        updateSkill(skill.id, "years", e.target.value)
                      }
                      required
                    />
                  </div>
                  {skills.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSkill(skill.id)}
                      className="text-muted hover:text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addSkill}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Another Skill
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="City, State"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Next →
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
