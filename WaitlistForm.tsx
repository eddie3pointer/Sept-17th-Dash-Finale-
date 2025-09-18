import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, CheckCircle, User, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import exampleImage from 'figma:asset/8d0788efa89b3d8711e2bee6871dc42a86cf791c.png';

interface FormData {
  email: string;
  name: string;
  location: string;
  runnerType: string;
}

export function WaitlistForm() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    name: '',
    location: '',
    runnerType: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <motion.div
        className="bg-gradient-to-br from-green-900/20 to-green-600/10 rounded-2xl p-8 border border-green-500/30 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
        </motion.div>
        
        <h3 className="text-2xl text-white mb-4">Welcome to the Future!</h3>
        <p className="text-gray-300 mb-6 max-w-md mx-auto">
          You're on the Dash waitlist! We'll notify you as soon as we launch and share exclusive updates on our progress.
        </p>
        
        <div className="bg-green-400/10 rounded-lg p-4 border border-green-400/20">
          <p className="text-green-400 text-sm">
            🎉 <strong>You're runner #{Math.floor(Math.random() * 1000) + 500}</strong> on our waitlist!
          </p>
        </div>

        <div className="mt-6 text-gray-400 text-sm">
          <p>Follow our journey:</p>
          <div className="flex items-center justify-center space-x-4 mt-2">
            <span className="text-yellow-400">@DashRunning</span>
            <span>•</span>
            <span className="text-yellow-400">dash.run</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="bg-gradient-to-br from-yellow-900/30 to-orange-600/20 rounded-2xl p-8 border border-yellow-400/30"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 mr-3 bg-yellow-400 rounded-xl p-2">
            <img 
              src={exampleImage} 
              alt="Dash Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h3 className="text-2xl text-white">Join the Dash Waitlist</h3>
            <p className="text-yellow-400">Be first to experience the future of running</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-yellow-400 text-xl mb-1">100%</div>
            <div className="text-gray-400 text-xs">Free to Join</div>
          </div>
          <div className="text-center">
            <div className="text-yellow-400 text-xl mb-1">Early</div>
            <div className="text-gray-400 text-xs">Access</div>
          </div>
          <div className="text-center">
            <div className="text-yellow-400 text-xl mb-1">No</div>
            <div className="text-gray-400 text-xs">Spam Ever</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white flex items-center">
              <User className="w-4 h-4 mr-2" />
              Name
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Your name"
              className="bg-black/40 border-gray-600 text-white placeholder:text-gray-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-white flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              Location
            </Label>
            <Input
              id="location"
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="City, State/Country"
              className="bg-black/40 border-gray-600 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-white flex items-center">
            <Mail className="w-4 h-4 mr-2" />
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="your@email.com"
            className="bg-black/40 border-gray-600 text-white placeholder:text-gray-500"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="runner-type" className="text-white">
            What kind of runner are you?
          </Label>
          <Select value={formData.runnerType} onValueChange={(value) => handleInputChange('runnerType', value)}>
            <SelectTrigger className="bg-black/40 border-gray-600 text-white">
              <SelectValue placeholder="Select your running style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">🏃‍♀️ New to running</SelectItem>
              <SelectItem value="casual">🚶‍♂️ Casual runner</SelectItem>
              <SelectItem value="regular">🏃‍♂️ Regular runner (2-3x/week)</SelectItem>
              <SelectItem value="serious">🏃‍♀️ Serious runner (4+x/week)</SelectItem>
              <SelectItem value="competitive">🏆 Competitive/Racing</SelectItem>
              <SelectItem value="ultra">⚡ Ultra/Marathon runner</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          type="submit"
          disabled={isLoading || !formData.email || !formData.name}
          className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-medium py-3 text-lg disabled:opacity-50"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2"></div>
              Joining Waitlist...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              Join the Waitlist
              <ArrowRight className="w-5 h-5 ml-2" />
            </div>
          )}
        </Button>

        <div className="text-center">
          <p className="text-gray-400 text-sm">
            By joining, you agree to receive updates about Dash. 
            <br />
            <span className="text-yellow-400">Unsubscribe anytime.</span>
          </p>
        </div>
      </form>

      <div className="mt-6 p-4 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
        <p className="text-yellow-400 text-sm text-center">
          💡 <strong>Early members get:</strong> Beta access, Exclusive pre-release events, and direct input on development
        </p>
      </div>
    </motion.div>
  );
}