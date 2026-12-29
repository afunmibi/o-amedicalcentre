import {
  Stethoscope, FlaskRoundIcon as Flask, Pill, Scan, Baby, Heart, Activity,
  Ambulance, Shield, Syringe, CalendarCheck, UserCheck, Microscope, Bone,
  Ear, Brain, Zap, HeartPulse, Users, Calendar, Award, Star, Clock,
  HeartHandshake, BadgeCheck, Building2, CheckCircle, FileText, Lock,
} from "lucide-react";

const iconMap = {
  Stethoscope,
  FlaskRoundIcon: Flask,
  Flask: Flask,
  Pill,
  Scan,
  Baby,
  Heart,
  Activity,
  Ambulance,
  Shield,
  Syringe,
  CalendarCheck,
  UserCheck,
  Microscope,
  Bone,
  Ear,
  Brain,
  Zap,
  HeartPulse,
  Users,
  Calendar,
  Award,
  Star,
  Clock,
  HeartHandshake,
  BadgeCheck,
  Building2,
  CheckCircle,
  FileText,
  Lock,
};

export default function resolveIcon(name) {
  return iconMap[name] || Stethoscope;
}