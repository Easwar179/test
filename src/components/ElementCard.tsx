import React from 'react';
import { Sparkles, Lock, Eye, MapPin, Users, Target, Building, Shield, Lightbulb, Handshake, DollarSign, FileText, Zap, Globe, TrendingUp, Factory, Briefcase, GraduationCap, Cpu, Network, Coins, Scale, UserCheck, Cog, Rocket, TreePine, Award, BookOpen, Heart, Layers, Database, Cloud, Settings, CheckCircle, Star, Crown, Gem, Trophy, Puzzle, Wrench, Compass, Mountain } from 'lucide-react';

interface ElementCardProps {
  element: string;
  isDraggable: boolean;
  isLocked?: boolean;
  isRecent?: boolean;
}

const getElementIcon = (element: string) => {
  const iconMap: { [key: string]: React.ComponentType<any> } = {
    // Foundational Elements
    'Vision': Eye,
    'India': MapPin,
    'Talent': Users,
    'Strategy': Target,
    'Infrastructure': Building,
    'Compliance': Shield,
    
    // Discovered Elements
    'Strategic GCC Plan': Target,
    'Skilled Workforce': GraduationCap,
    'Scalable GCC Hub': Factory,
    'Regulatory Approval': CheckCircle,
    'AI Research Center': Cpu,
    'Business Alignment': TrendingUp,
    'Incentive Package': DollarSign,
    'Operational Facility': Building,
    'Legal Framework': Scale,
    'Talent Pipeline': Network,
    'Investment Commitment': Coins,
    'Tech Ecosystem': Globe,
    'Local Collaboration': Handshake,
    'Smart City Hub': Zap,
    'Financial Compliance': FileText,
    'Talent Strategy': UserCheck,
    'Economic Advantage': TrendingUp,
    'Innovation Roadmap': Rocket,
    'Operational Excellence': Award,
    'Public-Private Partnership': Handshake,
    'Policy Alignment': Target,
    'Regulatory Framework': Shield,
    'Workforce Investment': GraduationCap,
    'Scalable Operations': Cog,
    'Collaborative Innovation': Lightbulb,
    'Innovation Vision': Eye,
    'Local Ecosystem': TreePine,
    'Ethical Innovation': Heart,
    'Subsidized Investment': Coins,
    'Workforce Strategy': Users,
    'Strategic Hub': Building,
    'Market Entry Plan': MapPin,
    'Regulatory Partnership': Handshake,
    'R&D Investment': Lightbulb,
    'Innovation Policy': FileText,
    'Strategic Partnership': Briefcase,
    'Global Innovation Hub': Globe,
    'Operational Blueprint': BookOpen,
    'Regulatory Ecosystem': Layers,
    'Scalable Workforce': Users,
    'Governance Model': Crown,
    'Cost-Effective Hub': DollarSign,
    'Innovation Talent': Star,
    'Smart Infrastructure': Network,
    'Strategic Investment': Gem,
    'Compliant Innovation': Shield,
    'Workforce Ecosystem': TreePine,
    'Digital Transformation': Database,
    'GCC Vision': Eye,
    'Sustainable Operations': Settings
  };
  
  return iconMap[element] || Sparkles;
};
const ElementCard: React.FC<ElementCardProps> = ({ 
  element, 
  isDraggable, 
  isLocked = false,
  isRecent = false
}) => {
  const handleDragStart = (e: React.DragEvent) => {
    if (isDraggable && !isLocked) {
      e.dataTransfer.setData('text/plain', element);
      e.dataTransfer.effectAllowed = 'copy';
    }
  };

  if (isLocked) {
    return (
      <div className="w-full h-16 bg-gray-800/50 border border-gray-700 rounded-lg flex items-center justify-center">
        <Lock className="w-4 h-4 text-gray-500" />
      </div>
    );
  }

  const IconComponent = getElementIcon(element);

  return (
    <div
      draggable={isDraggable && !isLocked}
      onDragStart={handleDragStart}
      className={`
        w-full h-20 bg-gradient-to-r rounded-lg flex items-center justify-center
        text-white font-medium text-sm text-center px-2
        border transition-all duration-300 relative overflow-hidden
        ${isRecent 
          ? 'from-green-500/20 to-emerald-500/20 border-green-500/40 animate-pulse' 
          : 'from-pink-500/20 to-blue-500/20 border-pink-500/30'
        }
        ${isDraggable && !isLocked 
          ? 'cursor-grab hover:scale-105 hover:shadow-lg hover:from-pink-500/30 hover:to-blue-500/30 hover:border-pink-400' 
          : 'cursor-default'
        }
        ${isDraggable && !isLocked ? 'active:cursor-grabbing' : ''}
      `}
    >
      {isDraggable && !isLocked && (
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      )}
      <span className="relative z-10 flex items-center space-x-1">
        <IconComponent className="w-4 h-4" />
        <span>{element}</span>
        {isRecent && <span className="text-xs text-green-400">✨</span>}
      </span>
    </div>
  );
};

export default ElementCard;