"use client"

import React, { useState, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {

  Sprout,
  Droplets,
  Truck,
  Menu,
  X,
  CheckCircle,
  ArrowRight,
  Leaf,
  Mic,
  LogOut,
  Camera,
  BookOpen,
  Shield,
  ShoppingCart,
  Users,
  MapPin,
  Calendar,
  Star,
  Play,
  Search,
  Filter,
  Heart,
  Share2,
  ThumbsUp,
  MessageCircle,
  ArrowLeft,
  Upload,
  RotateCcw,
  Microscope,
  ExternalLink,
  CloudSun,
  Satellite,
  Sun,
  Cloud,
  CloudRain,
  BarChart3,
  Home
} from "lucide-react"
import { API_BASE, getFertilizerOptions, getYieldAndFertilizer } from "@/lib/api"
import { ModeToggle } from "@/components/mode-toggle"
import { VoiceControl } from "@/components/VoiceControl"
import { DiseaseDetection } from "@/components/features/DiseaseDetection"
import { Marketplace } from "@/components/features/Marketplace"
import { WeatherForecast } from "@/components/features/WeatherForecast"
import { EquipmentRental } from "@/components/features/EquipmentRental"
import { YieldPrediction } from "@/components/features/YieldPrediction"

// Add this section after your imports in page.tsx

// Define voice commands for different languages
const voiceCommands = {
  en: [
    { phrases: ["go to dashboard", "open dashboard", "show dashboard"], action: "dashboard" },
    { phrases: ["equipment rental", "open equipment"], action: "equipment-rental" },
    { phrases: ["marketplace"], action: "marketplace" },
    { phrases: ["community"], action: "community" },
    { phrases: ["learning hub", "open learning"], action: "learning-hub" },
    { phrases: ["irrigation"], action: "irrigation" },
    { phrases: ["farm health", "crop monitoring"], action: "crop-analysis" },
    { phrases: ["weather forecast", "show weather"], action: "weather" },
    { phrases: ["yield prediction", "predict yield"], action: "yield-prediction" },
    { phrases: ["disease detection", "check disease"], action: "disease-detection" },
    { phrases: ["insurance"], action: "insurance" },
    { phrases: ["log out", "sign out"], action: "logout" },
  ],
  hi: [
    { phrases: ["डैशबोर्ड पर जाएं", "डैशबोर्ड खोलो"], action: "dashboard" },
    { phrases: ["उपकरण किराए पर लें", "उपकरण खोलो"], action: "equipment-rental" },
    { phrases: ["बाजार"], action: "marketplace" },
    { phrases: ["समुदाय"], action: "community" },
    { phrases: ["लर्निंग हब"], action: "learning-hub" },
    { phrases: ["सिंचाई"], action: "irrigation" },
    { phrases: ["खेत का स्वास्थ्य"], action: "crop-analysis" },
    { phrases: ["मौसम का पूर्वानुमान"], action: "weather" },
    { phrases: ["उपज की भविष्यवाणी"], action: "yield-prediction" },
    { phrases: ["रोग का पता लगाएं"], action: "disease-detection" },
    { phrases: ["बीमा"], action: "insurance" },
    { phrases: ["लॉग आउट करें", "साइन आउट करें"], action: "logout" },
  ],
  mr: [
    { phrases: ["डॅशबोर्डवर जा", "डॅशबोर्ड उघडा"], action: "dashboard" },
    { phrases: ["उपकरणे भाड्याने द्या", "उपकरणे उघडा"], action: "equipment-rental" },
    { phrases: ["बाजारपेठ"], action: "marketplace" },
    { phrases: ["समुदाय"], action: "community" },
    { phrases: ["शिक्षण केंद्र"], action: "learning-hub" },
    { phrases: ["सिंचन"], action: "irrigation" },
    { phrases: ["शेताचे आरोग्य"], action: "crop-analysis" },
    { phrases: ["हवामान अंदाज"], action: "weather" },
    { phrases: ["उत्पन्न अंदाज"], action: "yield-prediction" },
    { phrases: ["रोग ओळखा"], action: "disease-detection" },
    { phrases: ["विमा"], action: "insurance" },
    { phrases: ["लॉग आउट करा", "साइन आउट करा"], action: "logout" },
  ],
  kn: [
    { phrases: ["ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ"], action: "dashboard" },
    { phrases: ["ಉಪಕರಣ ಬಾಡಿಗೆ", "ಉಪಕರಣಗಳನ್ನು ತೆರೆಯಿರಿ"], action: "equipment-rental" },
    { phrases: ["ಮಾರುಕಟ್ಟೆ"], action: "marketplace" },
    { phrases: ["ಸಮುದಾಯ"], action: "community" },
    { phrases: ["ಕಲಿಕಾ ಕೇಂದ್ರ"], action: "learning-hub" },
    { phrases: ["ನೀರಾವರಿ"], action: "irrigation" },
    { phrases: ["ಫಾರ್ಮ್ ಆರೋಗ್ಯ"], action: "crop-analysis" },
    { phrases: ["ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ"], action: "weather" },
    { phrases: ["ಇಳುವರಿ ಭವಿಷ್ಯವಾಣಿ"], action: "yield-prediction" },
    { phrases: ["ರೋಗ ಪತ್ತೆ"], action: "disease-detection" },
    { phrases: ["ವಿಮೆ"], action: "insurance" },
    { phrases: ["ಲಾಗ್ ಔಟ್ ಮಾಡಿ"], action: "logout" },
  ],
};

// --- TRANSLATIONS OBJECT ---
const translations = {
  en: {
    // Landing Page
    appName: "KrishiMitra",
    tagline1: "Grow Smarter.",
    tagline2: "Harvest the Future.",
    heroDescription: "AI-powered insights for modern agriculture. Transform your farming with smart technology that works with nature, including revolutionary voice control capabilities.",
    getStarted: "Get Started",
    watchDemo: "Watch Demo",
    navHome: "Home",
    navFeatures: "Features",
    navAbout: "About",
    navContact: "Contact",
    login: "Login",
    signup: "Sign Up",
    featuresTitle: "Smart Farming Solutions",
    featuresDescription: "Harness the power of AI, IoT, and voice technology to optimize every aspect of your farming operation",
    aboutTitle: "Pioneering the Future of Agriculture",
    aboutDescription: "KrishiMitra is revolutionizing agriculture with cutting-edge AI and voice technology. Our platform aims to create a complete farming ecosystem where every operation can be controlled through intuitive voice commands, making farming more accessible and efficient than ever before.",
    aboutPoint1: "AI-powered crop optimization",
    aboutPoint2: "Voice-controlled platform management",
    aboutPoint3: "Hands-free equipment monitoring",
    aboutPoint4: "Sustainable farming practices",
    aboutPoint5: "Real-time intelligent assistance",
    voiceControlled: "Controlled",
    ctaTitle: "Ready to Transform Your Farm?",
    ctaDescription: "Join the future of farming with AI-powered insights and revolutionary voice control technology",
    startFreeTrial: "Start Free Trial",
    scheduleDemo: "Schedule Demo",
    footerDescription: "Empowering farmers with AI-driven insights for sustainable and profitable agriculture.",
    footerProduct: "Product",
    footerPricing: "Pricing",
    footerAPI: "API",
    footerIntegrations: "Integrations",
    footerCompany: "Company",
    footerBlog: "Blog",
    footerCareers: "Careers",
    footerNewsletter: "Newsletter",
    newsletterDescription: "Stay updated with farming insights",
    subscribe: "Subscribe",
    enterEmail: "Enter your email",
    rightsReserved: "© 2024 KrishiMitra. All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    cookiePolicy: "Cookie Policy",
    // Login Dialog
    dialogTitle: "Welcome to KrishiMitra",
    dialogDescription: "Join the future of smart farming",
    fullName: "Full Name",
    email: "Email",
    password: "Password",
    createAccount: "Create Account",
    continueWith: "Or continue with",
    google: "Google",
    facebook: "Facebook",
    signIn: "Sign In",
    // Logged In App
    logout: "Logout",
    dashboard: "Dashboard",
    equipment: "Equipment",
    marketplace: "Marketplace",
    community: "Community",
    learning: "Learning",
    dashboardWelcome: "Welcome to Your Farm Dashboard",
    dashboardDescription: "Manage your entire farming operation from one place",
    openFeature: "Open",
    backToDashboard: "Back to Dashboard",
    // Equipment Rental Page
    equipmentRentalTitle: "Equipment Rental",
    equipmentRentalDescription: "Rent farming equipment from nearby farmers",
    knowYourFarmHealth: "Know Your Farm Health",
    availableEquipment: "Available Equipment",
    filter: "Filter",
    search: "Search",
    owner: "Owner",
    pricePerDay: "/day",
    kmAway: "km away",
    rentNow: "Rent Now",
    notAvailable: "Not Available",
    currentlyRented: "Currently Rented",
    yourRentals: "Your Rentals",
    endsInDays: "Ends in {count} days",
    track: "Track",
    quickActions: "Quick Actions",
    scheduleRental: "Schedule Rental",
    listMyEquipment: "List My Equipment",
    // Marketplace Page
    marketplaceTitle: "Marketplace",
    marketplaceDescription: "Buy and sell crops at fair market prices",
    buyCrops: "Buy Crops",
    sellCrops: "Sell Crops",
    marketPrices: "Market Prices",
    trending: "Trending",
    by: "by",
    kgAvailable: "kg available",
    buyNow: "Buy Now",
    listYourCrops: "List Your Crops",
    sellYourHarvest: "Sell your harvest directly to buyers",
    // Market Prices
    state: "State",
    district: "District",
    market: "Market",
    commodity: "Commodity",
    variety: "Variety",
    grade: "Grade",
    arrivalDate: "Arrival Date",
    minPrice: "Min Price (₹/q)",
    maxPrice: "Max Price (₹/q)",
    modalPrice: "Modal Price (₹/q)",
    showColumns: "Show Columns",
    searchCommodity: "Search commodity...",
    sortBy: "Sort by",
    ascending: "Ascending",
    descending: "Descending",
    dataSourceNote: "Data fetched today from Government of India",
    totalRecords: "Total Records",
    showRecords: "Show records",
    loadMore: "Load More",
    cropName: "Crop Name",
    quantityKg: "Quantity (kg)",
    pricePerKg: "Price per kg (₹)",
    location: "Location",
    harvestDate: "Harvest Date",
    description: "Description",
    uploadPhotos: "Upload Photos",
    uploadPrompt: "Click to upload crop photos",
    listCropForSale: "List Crop for Sale",
    // Community Page
    communityTitle: "Farmer Community",
    communityDescription: "Connect, share, and learn from fellow farmers",
    communityPosts: "Community Posts",
    newPost: "New Post",
    share: "Share",
    expertQA: "Expert Q&A",
    askQuestion: "Ask Question",
    popularTopics: "Popular Topics",
    posts: "posts",
    // Learning Hub Page
    learningHubTitle: "Learning Hub",
    learningHubDescription: "Master modern farming techniques with expert guidance",
    watchPreview: "Watch Preview",
    studentsEnrolled: "students enrolled",
    startLearning: "Start Learning",
    aiAssistant: "AI Farming Assistant",
    aiAssistantDescription: "Get instant answers to your farming questions",
    askAnything: "Ask me anything about farming...",
    ask: "Ask",
    // Irrigation Page
    irrigationTitle: "Get Irrigation Setup",
    irrigationDescription: "Connect with trusted local irrigation service providers for setup and maintenance.",
    whySmartIrrigation: "Why Smart Irrigation?",
    irrigationBenefitText: "Traditional irrigation methods waste up to 50% of water. Smart irrigation systems use sensors, weather data, and AI to deliver the right amount of water at the right time.",
    keyBenefits: "Key Benefits:",
    benefit1: "• Save up to 40% water consumption",
    benefit2: "• Reduce irrigation costs by 30%",
    benefit3: "• Increase crop yield by 15-25%",
    benefit4: "• Prevent over/under watering",
    successStory: "Success Story",
    farmerStory: `"After installing smart irrigation in my 5-acre wheat farm, I reduced water usage by 35% and increased yield by 20%. The system pays for itself within 2 seasons!"`,
    waterSaved: "Water Saved",
    yieldIncrease: "Yield Increase",
    annualSavings: "Annual Savings",
    // Insurance Page
    insuranceTitle: "Crop Insurance",
    insuranceDescription: "Protect your crops and secure your farming investment",
    whatIsCropInsurance: "What is Crop Insurance?",
    insuranceBenefitText: "Crop insurance protects farmers against financial losses due to natural disasters, weather conditions, pests, and diseases that can damage or destroy crops.",
    coverageIncludes: "Coverage Includes:",
    coverage1: "• Drought and flood damage",
    coverage2: "• Hail and wind storms",
    coverage3: "• Pest and disease outbreaks",
    coverage4: "• Fire and lightning strikes",
    govtSchemes: "Government Schemes",
    // Crop Monitoring Page
    cropMonitoringTitle: "Farm Health Monitoring",
    cropMonitoringDescription: "Advanced farm health monitoring using IoT sensors",
    liveMonitoringData: "Farm Health Monitoring Data",
    soilMoisture: "Soil Moisture",
    soilPH: "Soil pH",
    temperature: "Temperature",
    ndviIndex: "NDVI Index",
    // Weather Forecast Page
    weatherForecastTitle: "Weather Forecasting",
    weatherForecastDescription: "Stay ahead with accurate weather predictions for better farming decisions",
    sevenDayForecast: "7-Day Weather Forecast based on your location:",
    // Disease Detection Page
    diseaseDetectionTitle: "Disease Detection",
    diseaseDetectionDescription: "AI-powered crop disease identification and prevention",
    uploadForAnalysis: "Upload Image for Analysis",
    dropImagePrompt: "Drop your crop image here or click to browse",
    uploadImage: "Upload Image",
    commonCropDiseases: "Common Crop Diseases",
    // Yield Prediction Page
    yieldPredictionTitle: "Crop Recommendation",
    yieldPredictionDescription: "AI-powered crop recommendation for better planning and sales",
    currentSeasonPrediction: "Current Season Prediction",
    predictedYield: "Predicted Wheat Yield",
    yieldAboveLast: "15% above last season",
    benefits: "Benefits",
    betterPlanning: "Better Planning",
    betterPlanningDesc: "Plan harvesting and storage in advance",
    maximizeRevenue: "Maximize Revenue",
    maximizeRevenueDesc: "Time market sales for best prices",
  },
  hi: {
    // Landing Page
    appName: "कृषिमित्र",
    tagline1: "स्मार्ट उगाएं।",
    tagline2: "भविष्य की कटाई करें।",
    heroDescription: "आधुनिक कृषि के लिए एआई-संचालित अंतर्दृष्टि। अपनी खेती को स्मार्ट तकनीक से बदलें जो प्रकृति के साथ काम करती है, जिसमें क्रांतिकारी वॉयस कंट्रोल क्षमताएं भी शामिल हैं।",
    getStarted: "शुरू करें",
    watchDemo: "डेमो देखें",
    navHome: "होम",
    navFeatures: "विशेषताएँ",
    navAbout: "हमारे बारे में",
    navContact: "संपर्क",
    login: "लॉग इन",
    signup: "साइन अप",
    featuresTitle: "स्मार्ट खेती समाधान",
    featuresDescription: "अपने खेती के हर पहलू को अनुकूलित करने के लिए एआई, आईओटी, और वॉयस तकनीक की शक्ति का उपयोग करें",
    aboutTitle: "कृषि के भविष्य का नेतृत्व",
    aboutDescription: "कृषिमित्र अत्याधुनिक एआई और वॉयस तकनीक के साथ कृषि में क्रांति ला रहा है। हमारा मंच एक संपूर्ण खेती पारिस्थितिकी तंत्र बनाने का लक्ष्य रखता है जहां हर ऑपरेशन को सहज वॉयस कमांड के माध्यम से नियंत्रित किया जा सकता है, जिससे खेती पहले से कहीं अधिक सुलभ और कुशल हो जाती है।",
    aboutPoint1: "एआई-संचालित फसल अनुकूलन",
    aboutPoint2: "वॉयस-नियंत्रित प्लेटफ़ॉर्म प्रबंधन",
    aboutPoint3: "हैंड्स-फ्री उपकरण निगरानी",
    aboutPoint4: "टिकाऊ खेती के तरीके",
    aboutPoint5: "वास्तविक समय में बुद्धिमान सहायता",
    voiceControlled: "नियंत्रित",
    ctaTitle: "अपनी खेती को बदलने के लिए तैयार हैं?",
    ctaDescription: "एआई-संचालित अंतर्दृष्टि और क्रांतिकारी वॉयस कंट्रोल तकनीक के साथ खेती के भविष्य में शामिल हों",
    startFreeTrial: "मुफ्त परीक्षण शुरू करें",
    scheduleDemo: "डेमो शेड्यूल करें",
    footerDescription: "टिकाऊ और लाभदायक कृषि के लिए किसानों को एआई-संचालित अंतर्दृष्टि के साथ सशक्त बनाना।",
    footerProduct: "उत्पाद",
    footerPricing: "मूल्य निर्धारण",
    footerAPI: "एपीआई",
    footerIntegrations: "एकीकरण",
    footerCompany: "कंपनी",
    footerBlog: "ब्लॉग",
    footerCareers: "करियर",
    footerNewsletter: "न्यूज़लेटर",
    newsletterDescription: "खेती की जानकारी से अपडेट रहें",
    subscribe: "सब्सक्राइब करें",
    enterEmail: "अपना ईमेल दर्ज करें",
    rightsReserved: "© 2024 कृषिमित्र। सर्वाधिकार सुरक्षित।",
    privacyPolicy: "गोपनीयता नीति",
    termsOfService: "सेवा की शर्तें",
    cookiePolicy: "कुकी नीति",
    // Login Dialog
    dialogTitle: "कृषिमित्र में आपका स्वागत है",
    dialogDescription: "स्मार्ट खेती के भविष्य में शामिल हों",
    fullName: "पूरा नाम",
    email: "ईमेल",
    password: "पासवर्ड",
    createAccount: "खाता बनाएं",
    continueWith: "या इसके साथ जारी रखें",
    google: "गूगल",
    facebook: "फेसबुक",
    signIn: "साइन इन करें",
    // Logged In App
    logout: "लॉग आउट",
    dashboard: "डैशबोर्ड",
    equipment: "उपकरण",
    marketplace: "बाज़ार",
    community: "समुदाय",
    learning: "सीखना",
    dashboardWelcome: "आपके फार्म डैशबोर्ड में आपका स्वागत है",
    dashboardDescription: "अपने पूरे खेती के ऑपरेशन को एक ही जगह से प्रबंधित करें",
    openFeature: "खोलें",
    backToDashboard: "डैशबोर्ड पर वापस जाएं",
    // Equipment Rental Page
    equipmentRentalTitle: "उपकरण किराया",
    equipmentRentalDescription: "आस-पास के किसानों से खेती के उपकरण किराए पर लें",
    knowYourFarmHealth: "अपने खेत का स्वास्थ्य जानें",
    availableEquipment: "उपलब्ध उपकरण",
    filter: "फ़िल्टर",
    search: "खोज",
    owner: "मालिक",
    pricePerDay: "/दिन",
    kmAway: "किमी दूर",
    rentNow: "अभी किराए पर लें",
    notAvailable: "उपलब्ध नहीं है",
    currentlyRented: "अभी किराए पर है",
    yourRentals: "आपके किराए",
    endsInDays: "{count} दिनों में समाप्त होगा",
    track: "ट्रैक",
    quickActions: "त्वरित कार्रवाई",
    scheduleRental: "किराया शेड्यूल करें",
    listMyEquipment: "मेरे उपकरण सूचीबद्ध करें",
    // Marketplace Page
    marketplaceTitle: "बाज़ार",
    marketplaceDescription: "उचित बाजार मूल्य पर फसलें खरीदें और बेचें",
    buyCrops: "फसलें खरीदें",
    sellCrops: "फसलें बेचें",
    marketPrices: "बाजार भाव",
    trending: "ट्रेंडिंग",
    by: "द्वारा",
    kgAvailable: "किलो उपलब्ध",
    buyNow: "अभी खरीदें",
    listYourCrops: "अपनी फसलें सूचीबद्ध करें",
    sellYourHarvest: "अपनी फसल सीधे खरीदारों को बेचें",
    // Market Prices
    state: "राज्य",
    district: "जिला",
    market: "बाजार",
    commodity: "वस्तु",
    variety: "किस्म",
    grade: "ग्रेड",
    arrivalDate: "आगमन तिथि",
    minPrice: "न्यूनतम मूल्य (₹/q)",
    maxPrice: "अधिकतम मूल्य (₹/q)",
    modalPrice: "मोडल मूल्य (₹/q)",
    showColumns: "कॉलम दिखाएं",
    searchCommodity: "वस्तु खोजें...",
    sortBy: "क्रमबद्ध करें",
    ascending: "आरोही",
    descending: "अवरोही",
    dataSourceNote: "आज भारत सरकार से डेटा लिया गया",
    totalRecords: "कुल रिकॉर्ड",
    showRecords: "रिकॉर्ड दिखाएं",
    loadMore: "और लोड करें",
    cropName: "फसल का नाम",
    quantityKg: "मात्रा (किलो)",
    pricePerKg: "मूल्य प्रति किलो (₹)",
    location: "स्थान",
    harvestDate: "कटाई की तारीख",
    description: "विवरण",
    uploadPhotos: "फोटो अपलोड करें",
    uploadPrompt: "फसल की तस्वीरें अपलोड करने के लिए क्लिक करें",
    listCropForSale: "बिक्री के लिए फसल सूचीबद्ध करें",
    // Community Page
    communityTitle: "किसान समुदाय",
    communityDescription: "साथी किसानों से जुड़ें, साझा करें और सीखें",
    communityPosts: "सामुदायिक पोस्ट",
    newPost: "नई पोस्ट",
    share: "शेयर करें",
    expertQA: "विशेषज्ञ प्रश्नोत्तर",
    askQuestion: "प्रश्न पूछें",
    popularTopics: "लोकप्रिय विषय",
    posts: "पोस्ट",
    // Learning Hub Page
    learningHubTitle: "लर्निंग हब",
    learningHubDescription: "विशेषज्ञ मार्गदर्शन के साथ आधुनिक खेती की तकनीकें सीखें",
    watchPreview: "पूर्वावलोकन देखें",
    studentsEnrolled: "छात्र नामांकित",
    startLearning: "सीखना शुरू करें",
    aiAssistant: "एआई खेती सहायक",
    aiAssistantDescription: "अपने खेती के सवालों के तुरंत जवाब पाएं",
    askAnything: "खेती के बारे में कुछ भी पूछें...",
    ask: "पूछें",
    // Irrigation Page
    irrigationTitle: "सिंचाई सेटअप",
    irrigationDescription: "सेटअप और रखरखाव के लिए विश्वसनीय स्थानीय सिंचाई सेवा प्रदाताओं से जुड़ें।",
    whySmartIrrigation: "स्मार्ट सिंचाई क्यों?",
    irrigationBenefitText: "पारंपरिक सिंचाई विधियों में 50% तक पानी बर्बाद होता है। स्मार्ट सिंचाई प्रणाली सेंसर, मौसम डेटा और एआई का उपयोग करके सही समय पर सही मात्रा में पानी पहुंचाती है।",
    keyBenefits: "मुख्य लाभ:",
    benefit1: "• 40% तक पानी की खपत बचाएं",
    benefit2: "• सिंचाई लागत 30% तक कम करें",
    benefit3: "• फसल की पैदावार 15-25% तक बढ़ाएं",
    benefit4: "• अधिक/कम पानी देने से रोकें",
    successStory: "सफलता की कहानी",
    farmerStory: `"मेरे 5 एकड़ के गेहूं के खेत में स्मार्ट सिंचाई लगाने के बाद, मैंने पानी का उपयोग 35% कम कर दिया और पैदावार 20% बढ़ा दी। यह प्रणाली 2 सीजन के भीतर ही अपनी लागत वसूल कर लेती है!"`,
    waterSaved: "पानी की बचत",
    yieldIncrease: "पैदावार में वृद्धि",
    annualSavings: "वार्षिक बचत",
    // Insurance Page
    insuranceTitle: "फसल बीमा",
    insuranceDescription: "अपनी फसलों की रक्षा करें और अपने कृषि निवेश को सुरक्षित करें",
    whatIsCropInsurance: "फसल बीमा क्या है?",
    insuranceBenefitText: "फसल बीमा किसानों को प्राकृतिक आपदाओं, मौसम की स्थिति, कीटों और बीमारियों के कारण होने वाले वित्तीय नुकसान से बचाता है जो फसलों को नुकसान पहुंचा सकते हैं या नष्ट कर सकते हैं।",
    coverageIncludes: "कवरेज में शामिल हैं:",
    coverage1: "• सूखा और बाढ़ से नुकसान",
    coverage2: "• ओलावृष्टि और आंधी",
    coverage3: "• कीट और रोग का प्रकोप",
    coverage4: "• आग और बिजली गिरना",
    govtSchemes: "सरकारी योजनाएं",
    // Crop Monitoring Page
    cropMonitoringTitle: "खेत स्वास्थ्य की निगरानी",
    cropMonitoringDescription: "ड्रोन, आईओटी सेंसर और सैटेलाइट इमेजरी का उपयोग करके उन्नत खेत स्वास्थ्य निगरानी",
    liveMonitoringData: "लाइव निगरानी डेटा",
    soilMoisture: "मिट्टी की नमी",
    soilPH: "मिट्टी का पीएच",
    temperature: "तापमान",
    ndviIndex: "एनडीवीआई सूचकांक",
    // Weather Forecast Page
    weatherForecastTitle: "मौसम विवरण",
    weatherForecastDescription: "बेहतर कृषि निर्णयों के लिए सटीक मौसम पूर्वानुमानों के साथ आगे रहें",
    sevenDayForecast: "7-दिन का मौसम पूर्वानुमान",
    // Disease Detection Page
    diseaseDetectionTitle: "रोग का पता लगाना",
    diseaseDetectionDescription: "एआई-संचालित फसल रोग की पहचान और रोकथाम",
    uploadForAnalysis: "विश्लेषण के लिए छवि अपलोड करें",
    dropImagePrompt: "अपनी फसल की छवि यहां छोड़ें या ब्राउज़ करने के लिए क्लिक करें",
    uploadImage: "छवि अपलोड करें",
    commonCropDiseases: "आम फसल रोग",
    // Yield Prediction Page
    yieldPredictionTitle: "उपज की भविष्यवाणी",
    yieldPredictionDescription: "बेहतर योजना और बिक्री के लिए एआई-संचालित उपज पूर्वानुमान",
    currentSeasonPrediction: "वर्तमान सीजन की भविष्यवाणी",
    predictedYield: "अनुमानित गेहूं की उपज",
    yieldAboveLast: "पिछले सीजन से 15% अधिक",
    benefits: "लाभ",
    betterPlanning: "बेहतर योजना",
    betterPlanningDesc: "कटाई और भंडारण की पहले से योजना बनाएं",
    maximizeRevenue: "राजस्व अधिकतम करें",
    maximizeRevenueDesc: "सर्वोत्तम कीमतों के लिए बाजार बिक्री का समय",
  },
  mr: {
    // Landing Page
    appName: "कृषिमित्र",
    tagline1: "स्मार्ट वाढवा.",
    tagline2: "भविष्याची कापणी करा.",
    heroDescription: "आधुनिक शेतीसाठी एआय-चालित अंतर्दृष्टी. आपल्या शेतीला स्मार्ट तंत्रज्ञानाने बदला जे निसर्गासोबत काम करते, ज्यात क्रांतिकारी व्हॉइस कंट्रोल क्षमतांचा समावेश आहे.",
    getStarted: "सुरुवात करा",
    watchDemo: "डेमो पहा",
    navHome: "होम",
    navFeatures: "वैशिष्ट्ये",
    navAbout: "आमच्याबद्दल",
    navContact: "संपर्क",
    login: "लॉग इन",
    signup: "साइन अप",
    featuresTitle: "स्मार्ट शेती उपाय",
    featuresDescription: "आपल्या शेतीच्या प्रत्येक पैलूला ऑप्टिमाइझ करण्यासाठी एआय, आयओटी आणि व्हॉइस तंत्रज्ञानाची शक्ती वापरा",
    aboutTitle: "शेतीच्या भविष्याचे प्रणेते",
    aboutDescription: "कृषिमित्र अत्याधुनिक एआय आणि व्हॉइस तंत्रज्ञानाने शेतीत क्रांती घडवत आहे. आमचे प्लॅटफॉर्म एक संपूर्ण शेती इकोसिस्टम तयार करण्याचे उद्दिष्ट ठेवते जिथे प्रत्येक ऑपरेशन अंतर्ज्ञानी व्हॉइस कमांडद्वारे नियंत्रित केले जाऊ शकते, ज्यामुळे शेती पूर्वीपेक्षा अधिक सुलभ आणि कार्यक्षम बनते.",
    aboutPoint1: "एआय-चालित पीक ऑप्टिमायझेशन",
    aboutPoint2: "व्हॉइस-नियंत्रित प्लॅटफॉर्म व्यवस्थापन",
    aboutPoint3: "हँड्स-फ्री उपकरणे देखरेख",
    aboutPoint4: "शाश्वत शेती पद्धती",
    aboutPoint5: "रिअल-टाइम बुद्धिमान सहाय्य",
    voiceControlled: "नियंत्रित",
    ctaTitle: "आपली शेती बदलण्यासाठी तयार आहात का?",
    ctaDescription: "एआय-चालित अंतर्दृष्टी आणि क्रांतिकारी व्हॉइस कंट्रोल तंत्रज्ञानासह शेतीच्या भविष्यात सामील व्हा",
    startFreeTrial: "विनामूल्य चाचणी सुरू करा",
    scheduleDemo: "डेमो शेड्यूल करा",
    footerDescription: "शाश्वत आणि फायदेशीर शेतीसाठी शेतकऱ्यांना एआय-चालित अंतर्दृष्टीसह सक्षम करणे.",
    footerProduct: "उत्पादन",
    footerPricing: "किंमत",
    footerAPI: "एपीआय",
    footerIntegrations: "एकीकरण",
    footerCompany: "कंपनी",
    footerBlog: "ब्लॉग",
    footerCareers: "करिअर",
    footerNewsletter: "वृत्तपत्र",
    newsletterDescription: "शेतीविषयक माहितीसह अद्ययावत रहा",
    subscribe: "सदस्यता घ्या",
    enterEmail: "तुमचा ईमेल प्रविष्ट करा",
    rightsReserved: "© 2024 कृषिमित्र. सर्व हक्क राखीव.",
    privacyPolicy: "गोपनीयता धोरण",
    termsOfService: "सेवा अटी",
    cookiePolicy: "कुकी धोरण",
    // Login Dialog
    dialogTitle: "कृषिमित्र मध्ये आपले स्वागत आहे",
    dialogDescription: "स्मार्ट शेतीच्या भविष्यात सामील व्हा",
    fullName: "पूर्ण नाव",
    email: "ईमेल",
    password: "पासवर्ड",
    createAccount: "खाते तयार करा",
    continueWith: "किंवा यासह पुढे जा",
    google: "गुगल",
    facebook: "फेसबुक",
    signIn: "साइन इन करा",
    // Logged In App
    logout: "लॉग आउट",
    dashboard: "डॅशबोर्ड",
    equipment: "उपकरणे",
    marketplace: "बाजारपेठ",
    community: "समुदाय",
    learning: "शिकणे",
    dashboardWelcome: "तुमच्या फार्म डॅशबोर्डमध्ये स्वागत आहे",
    dashboardDescription: "तुमचे संपूर्ण शेतीचे ऑपरेशन एकाच ठिकाणाहून व्यवस्थापित करा",
    openFeature: "उघडा",
    backToDashboard: "डॅशबोर्डवर परत जा",
    // Equipment Rental Page
    equipmentRentalTitle: "उपकरणे भाड्याने देणे",
    equipmentRentalDescription: "जवळच्या शेतकऱ्यांकडून शेतीची उपकरणे भाड्याने घ्या",
    knowYourFarmHealth: "आपल्या शेताचे आरोग्य जाणून घ्या",
    availableEquipment: "उपलब्ध उपकरणे",
    filter: "फिल्टर",
    search: "शोध",
    owner: "मालक",
    pricePerDay: "/दिवस",
    kmAway: "किमी दूर",
    rentNow: "आता भाड्याने घ्या",
    notAvailable: "उपलब्ध नाही",
    currentlyRented: "सध्या भाड्याने दिले आहे",
    yourRentals: "तुमचे भाडे",
    endsInDays: "{count} दिवसात संपेल",
    track: "ट्रॅक",
    quickActions: "द्रुत क्रिया",
    scheduleRental: "भाडे शेड्यूल करा",
    listMyEquipment: "माझी उपकरणे सूचीबद्ध करा",
    // Marketplace Page
    marketplaceTitle: "बाजारपेठ",
    marketplaceDescription: "योग्य बाजारभावात पिके खरेदी आणि विक्री करा",
    buyCrops: "पिके खरेदी करा",
    sellCrops: "पिके विक्री करा",
    marketPrices: "बाजार भाव",
    trending: "ट्रेंडिंग",
    by: "द्वारे",
    kgAvailable: "किलो उपलब्ध",
    buyNow: "आता खरेदी करा",
    listYourCrops: "तुमची पिके सूचीबद्ध करा",
    sellYourHarvest: "तुमचे पीक थेट खरेदीदारांना विका",
    // Market Prices
    state: "राज्य",
    district: "जिल्हा",
    market: "बाजार",
    commodity: "वस्तू",
    variety: "प्रकार",
    grade: "ग्रेड",
    arrivalDate: "आगमन तारीख",
    minPrice: "किमान किंमत (₹/q)",
    maxPrice: "कमाल किंमत (₹/q)",
    modalPrice: "मोडल किंमत (₹/q)",
    showColumns: "स्तंभ दाखवा",
    searchCommodity: "वस्तू शोधा...",
    sortBy: "क्रम लावा",
    ascending: "आरोही",
    descending: "अवरोही",
    dataSourceNote: "आज भारत सरकारकडून डेटा आणला आहे",
    totalRecords: "एकूण नोंदी",
    showRecords: "नोंदी दाखवा",
    loadMore: "अजून दाखवा",
    cropName: "पिकाचे नाव",
    quantityKg: "प्रमाण (किलो)",
    pricePerKg: "प्रति किलो किंमत (₹)",
    location: "स्थान",
    harvestDate: "कापणीची तारीख",
    description: "वर्णन",
    uploadPhotos: "फोटो अपलोड करा",
    uploadPrompt: "पिकांचे फोटो अपलोड करण्यासाठी क्लिक करा",
    listCropForSale: "विक्रीसाठी पीक सूचीबद्ध करा",
    // Community Page
    communityTitle: "शेतकरी समुदाय",
    communityDescription: "सहकारी शेतकऱ्यांशी कनेक्ट व्हा, शेअर करा आणि शिका",
    communityPosts: "समुदाय पोस्ट",
    newPost: "नवीन पोस्ट",
    share: "शेअर करा",
    expertQA: "तज्ञ प्रश्नोत्तर",
    askQuestion: "प्रश्न विचारा",
    popularTopics: "लोकप्रिय विषय",
    posts: "पोस्ट",
    // Learning Hub Page
    learningHubTitle: "शिक्षण केंद्र",
    learningHubDescription: "तज्ञांच्या मार्गदर्शनाने आधुनिक शेती तंत्रात प्रभुत्व मिळवा",
    watchPreview: "पूर्वावलोकन पहा",
    studentsEnrolled: "विद्यार्थ्यांनी नोंदणी केली",
    startLearning: "शिकायला सुरुवात करा",
    aiAssistant: "एआय शेती सहाय्यक",
    aiAssistantDescription: "तुमच्या शेतीच्या प्रश्नांची त्वरित उत्तरे मिळवा",
    askAnything: "शेतीबद्दल काहीही विचारा...",
    ask: "विचारा",
    // Irrigation Page
    irrigationTitle: "सिंचन सेटअप",
    irrigationDescription: "सेटअप आणि देखभालीसाठी विश्वसनीय स्थानिक सिंचन सेवा प्रदात्यांशी कनेक्ट व्हा.",
    whySmartIrrigation: "स्मार्ट सिंचन का?",
    irrigationBenefitText: "पारंपारिक सिंचन पद्धतींमध्ये 50% पर्यंत पाणी वाया जाते. स्मार्ट सिंचन प्रणाली सेन्सर, हवामान डेटा आणि एआयचा वापर करून योग्य वेळी योग्य प्रमाणात पाणी पोहोचवते.",
    keyBenefits: "मुख्य फायदे:",
    benefit1: "• 40% पर्यंत पाण्याचा वापर वाचवा",
    benefit2: "• सिंचन खर्च 30% कमी करा",
    benefit3: "• पिकांचे उत्पादन 15-25% ने वाढवा",
    benefit4: "• जास्त/कमी पाणी देणे टाळा",
    successStory: "यशोगाथा",
    farmerStory: `"माझ्या 5 एकर गव्हाच्या शेतात स्मार्ट सिंचन बसवल्यानंतर, मी पाण्याचा वापर 35% कमी केला आणि उत्पादन 20% वाढवले. ही प्रणाली 2 हंगामातच स्वतःचा खर्च वसूल करते!"`,
    waterSaved: "पाण्याची बचत",
    yieldIncrease: "उत्पादनात वाढ",
    annualSavings: "वार्षिक बचत",
    // Insurance Page
    insuranceTitle: "पीक विमा",
    insuranceDescription: "आपल्या पिकांचे संरक्षण करा आणि आपली शेती गुंतवणूक सुरक्षित करा",
    whatIsCropInsurance: "पीक विमा म्हणजे काय?",
    insuranceBenefitText: "पीक विमा शेतकऱ्यांना नैसर्गिक आपत्ती, हवामानाची परिस्थिती, कीटक आणि रोगांमुळे होणाऱ्या आर्थिक नुकसानीपासून संरक्षण देतो ज्यामुळे पिकांचे नुकसान होऊ शकते किंवा नष्ट होऊ शकते.",
    coverageIncludes: "कव्हरेजमध्ये समाविष्ट आहे:",
    coverage1: "• दुष्काळ आणि पुराचे नुकसान",
    coverage2: "• गारपीट आणि वादळे",
    coverage3: "• कीटक आणि रोगांचा प्रादुर्भाव",
    coverage4: "• आग आणि वीज पडणे",
    govtSchemes: "सरकारी योजना",
    // Crop Monitoring Page
    cropMonitoringTitle: "शेती आरोग्य निरीक्षण",
    cropMonitoringDescription: "ड्रोन, आयओटी सेन्सर आणि सॅटेलाइट प्रतिमेचा वापर करून प्रगत शेती आरोग्य निरीक्षण",
    liveMonitoringData: "थेट निरीक्षण डेटा",
    soilMoisture: "जमिनीतील ओलावा",
    soilPH: "जमिनीचा पीएच",
    temperature: "तापमान",
    ndviIndex: "एनडीव्हीआय निर्देशांक",
    // Weather Forecast Page
    weatherForecastTitle: "हवामान तपशील",
    weatherForecastDescription: "चांगल्या शेतीच्या निर्णयासाठी अचूक हवामान अंदाजांसह पुढे रहा",
    sevenDayForecast: "७-दिवसांचा हवामान अंदाज",
    // Disease Detection Page
    diseaseDetectionTitle: "रोग ओळख",
    diseaseDetectionDescription: "एआय-चालित पीक रोग ओळख आणि प्रतिबंध",
    uploadForAnalysis: "विश्लेषणासाठी प्रतिमा अपलोड करा",
    dropImagePrompt: "तुमची पीक प्रतिमा येथे टाका किंवा ब्राउझ करण्यासाठी क्लिक करा",
    uploadImage: "प्रतिमा अपलोड करा",
    commonCropDiseases: "सामान्य पीक रोग",
    // Yield Prediction Page
    yieldPredictionTitle: "उत्पन्न अंदाज",
    yieldPredictionDescription: "उत्तम नियोजन आणि विक्रीसाठी एआय-चालित उत्पन्न अंदाज",
    currentSeasonPrediction: "चालू हंगामाचा अंदाज",
    predictedYield: "अपेक्षित गहू उत्पादन",
    yieldAboveLast: "मागील हंगामापेक्षा 15% जास्त",
    benefits: "फायदे",
    betterPlanning: "उत्तम नियोजन",
    betterPlanningDesc: "कापणी आणि साठवणुकीचे आगाऊ नियोजन करा",
    maximizeRevenue: "महसूल वाढवा",
    maximizeRevenueDesc: "सर्वोत्तम किंमतींसाठी बाजारातील विक्रीची वेळ साधा",
  },
  kn: {
    // Landing Page
    appName: "ಕೃಷಿಮಿತ್ರ",
    tagline1: "ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ಬೆಳೆಯಿರಿ.",
    tagline2: "ಭವಿಷ್ಯದ ಕೊಯ್ಲನ್ನು ಮಾಡಿರಿ.",
    heroDescription: "ಆಧುನಿಕ ಕೃಷಿಗಾಗಿ AI ಚಾಲಿತ ಒಳನೋಟಗಳು. ಧ್ವನಿ ನಿಯಂತ್ರಣ ಸಾಮರ್ಥ್ಯಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಕೃಷಿಯನ್ನು ರೂಪಾಂತರಿಸಿ.",
    getStarted: "ಪ್ರಾರಂಭಿಸಿ",
    watchDemo: "ಡೆಮೊ ವೀಕ್ಷಿಸಿ",
    navHome: "ಮುಖಪುಟ",
    navFeatures: "ವೈಶಿಷ್ಟ್ಯಗಳು",
    navAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
    navContact: "ಸಂಪರ್ಕ",
    login: "ಲಾಗಿನ್",
    signup: "ಸೈನ್ ಅಪ್",

    featuresTitle: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಪರಿಹಾರಗಳು",
    featuresDescription: "AI, IoT, ಧ್ವನಿ ತಂತ್ರಜ್ಞಾನದ ಶಕ್ತಿಯನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಕೃಷಿಯನ್ನು ಅಧಿಕೃತಗೊಳಿಸಿ",

    aboutTitle: "ಕೃಷಿಯ ಭವಿಷ್ಯಕ್ಕೆ ಮೇಲ್ವಿಚಾರಣೆ",
    aboutDescription: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಮತ್ತು ಧ್ವನಿ ತಂತ್ರಜ್ಞಾನದಿಂದ ಕೃಷಿಯಲ್ಲಿ ಕ್ರಾಂತಿ.",
    aboutPoint1: "AI ಚಾಲಿತ ಬೆಳೆ ಆಪ್ಟಿಮೈಜೆಷನ್",
    aboutPoint2: "ಧ್ವನಿ ನಿಯಂತ್ರಿತ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನಿರ್ವಹಣೆ",
    aboutPoint3: "ಹ್ಯಾಂಡ್ಸ್-ಫ್ರೀ ಉಪಕರಣ ಹದಗಾಣಿಕೆ",
    aboutPoint4: "ಸುಸ್ಥಿರ ಕೃಷಿ ಅಭ್ಯಾಸಗಳು",
    aboutPoint5: "ರಿಯಲ್-ಟೈಂ ಸಹಾಯ",
    voiceControlled: "ನಿಯಂತ್ರಿತ",

    ctaTitle: "ನಿಮ್ಮ ಖೇತ್ ಬದಲಾಯಿಸಲು ತಯಾರೇ?",
    ctaDescription: "AI ಒಳನೋಟಗಳು ಮತ್ತು ಧ್ವನಿ ನಿಯಂತ್ರಣದೊಂದಿಗೆ ಭವಿಷ್ಯಕ್ಕೆ ಕಾಲಿಡಿ",
    startFreeTrial: "ಉಚಿತ ಪ್ರಯೋಗ ಪ್ರಾರಂಭಿಸಿ",
    scheduleDemo: "ಡೆಮೊ ಶೆಡ್ಯೂಲ್ ಮಾಡಿ",

    footerDescription: "ಸಮರ್ಥನೀಯ ಮತ್ತು ಲಾಭದಾಯಕ ಕೃಷಿಗಾಗಿ AI ಚಾಲಿತ ಒಳನೋಟಗಳೊಂದಿಗೆ ರೈತರನ್ನು ಸಶಕ್ತಗೊಳಿಸುವುದು.",
    footerProduct: "ಉತ್ಪಾದನೆ",
    footerPricing: "ಬೆಲೆ ನಿರ್ಣಯ",
    footerAPI: "API",
    footerIntegrations: "ಏಕೀಕರಣಗಳು",
    footerCompany: "ಕಂಪನಿ",
    footerBlog: "ಬ್ಲಾಗ್",
    footerCareers: "ವೃತ್ತಿ",
    footerNewsletter: "ವಾರ್ತಾಪತ್ರ",
    newsletterDescription: "ಕೃಷಿ ಒಳನೋಟಗಳೊಂದಿಗೆ ಅಪ್‌ಡೇಟ್ ಆಗಿರಿ",
    subscribe: "ಸಬ್‌ಸ್ಕ್ರೈಬ್",
    enterEmail: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    rightsReserved: "© 2024 ಕೃಷಿಮಿತ್ರ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    privacyPolicy: "ಗೌಪ್ಯತೆ ನೀತಿ",
    termsOfService: "ಸೇವೆಯ ನಿಯಮಗಳು",
    cookiePolicy: "ಕುಕೀ ನೀತಿ",

    // Login Dialog
    dialogTitle: "ಕೃಷಿಮಿತ್ರಗೆ ಸ್ವಾಗತ",
    dialogDescription: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿಯ ಭವಿಷ್ಯದಲ್ಲಿ ಸೇರಿ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    email: "ಇಮೇಲ್",
    password: "ಗುಪ್ತಪದ",
    createAccount: "ಖಾತೆ ರಚಿಸಿ",
    continueWith: "ಅಥವಾ ಇದರೊಂದಿಗೆ ಮುಂದುವರಿಸಿ",
    google: "ಗೂಗಲ್",
    facebook: "ಫೇಸ್‌ಬುಕ್",
    signIn: "ಸೈನ್ ಇನ್",

    // Logged In App
    logout: "ಲಾಗ್ ಔಟ್",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    equipment: "ಉಪಕರಣ",
    marketplace: "ಮಾರುಕಟ್ಟೆ",
    community: "ಸಮುದಾಯ",
    learning: "ಕಲಿಕೆ",
    dashboardWelcome: "ನಿಮ್ಮ ಫಾರ್ಮ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸ್ವಾಗತ",
    dashboardDescription: "ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಸಂಪೂರ್ಣ ಕೃಷಿ ನಿರ್ವಹಣೆ",
    openFeature: "ತೆರೆಯಿರಿ",
    backToDashboard: "ಹಿಂದೆ ಹೋಗಿ",

    // Equipment Rental Page
    equipmentRentalTitle: "ಉಪಕರಣ ಬಾಡಿಗೆ",
    equipmentRentalDescription: "ಹತ್ತಿರದ ರೈತರಿಂದ ಉಪಕರಣ ಬಾಡಿಗೆ ಮಾಡಿ",
    knowYourFarmHealth: "ನಿಮ್ಮ ಫಾರ್ಮ್ ಆರೋಗ್ಯ ತಿಳಿಯಿರಿ",
    availableEquipment: "ಲಭ್ಯವಿರುವ ಉಪಕರಣಗಳು",
    filter: "ಫಿಲ್ಟರ್",
    search: "ಹುಡುಕು",
    owner: "ಮಾಲೀಕ",
    pricePerDay: "/ದಿನ",
    kmAway: "ಕಿ.ಮೀ ದೂರ",
    rentNow: "ಈಗ ಬಾಡಿಗೆ ಮಾಡಿ",
    notAvailable: "ಲಭ್ಯವಿಲ್ಲ",
    currentlyRented: "ಈಗ ಬಾಡಿಗೆ",
    yourRentals: "ನಿಮ್ಮ ಬಾಡಿಗೆಗಳು",
    endsInDays: "{count} ದಿನಗಳಲ್ಲಿ ಅಂತ್ಯ",
    track: "ಟ್ರ್ಯಾಕ್",
    quickActions: "ಶೀಘ್ರ ಕ್ರಿಯೆಗಳು",
    scheduleRental: "ಬಾಡಿಗೆ ಶೆಡ್ಯೂಲ್",
    listMyEquipment: "ನನ್ನ ಉಪಕರಣ ಪಟ್ಟಿ",

    // Marketplace Page
    marketplaceTitle: "ಮಾರುಕಟ್ಟೆ",
    marketplaceDescription: "ನ್ಯಾಯವಾದ ಬೆಲೆಗೆ ಬೆಳೆ ಖರೀದಿ/ಮಾರಾಟ",
    buyCrops: "ಬೆಳೆ ಖರೀದಿ",
    sellCrops: "ಬೆಳೆ ಮಾರಾಟ",
    marketPrices: "ಮಾರುಕಟ್ಟೆ ದರಗಳು",
    trending: "ಜೋರು",
    by: "ಗೆ",
    kgAvailable: "ಕೆಜಿ ಲಭ್ಯ",
    buyNow: "ಈಗ ಖರೀದಿ",
    listYourCrops: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ",
    sellYourHarvest: "ನಿಮ್ಮ ಕೊಯ್ಲು ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಿ",
    // Market Prices
    state: "ರಾಜ್ಯ",
    district: "ಜಿಲ್ಲೆ",
    market: "ಮಾರುಕಟ್ಟೆ",
    commodity: "ಸರಕು",
    variety: "ಪ್ರಕಾರ",
    grade: "ಗ್ರೇಡ್",
    arrivalDate: "ಆಗಮನ ದಿನಾಂಕ",
    minPrice: "ಕನಿಷ್ಠ ಬೆಲೆ",
    maxPrice: "ಗರಿಷ್ಠ ಬೆಲೆ",
    modalPrice: "ಮೋಡಲ್ ಬೆಲೆ",
    showColumns: "ಕಾಲಮ್ಗಳನ್ನು ತೋರಿಸು",
    searchCommodity: "ಸರಕು ಹುಡುಕಿ...",
    sortBy: "ಕ್ರಮವಿಧಾನ",
    ascending: "ಆರೋಹಣ",
    descending: "ಅವರೋಹಣ",
    dataSourceNote: "ಇಂದು ಭಾರತ ಸರ್ಕಾರದಿಂದ ಡೇಟಾ ಪಡೆಯಲಾಗಿದೆ",
    totalRecords: "ಒಟ್ಟು ದಾಖಲೆಗಳು",
    showRecords: "ದಾಖಲೆಗಳನ್ನು ತೋರಿಸು",
    loadMore: "ಹೆಚ್ಚು ಲೋಡ್ ಮಾಡಿ",
    cropName: "ಬೆಳೆಯ ಹೆಸರು",
    quantityKg: "ಪ್ರಮಾಣ (ಕೆಜಿ)",
    pricePerKg: "ಪ್ರತಿ ಕೆಜಿ ಬೆಲೆ (₹)",
    location: "ಸ್ಥಳ",
    harvestDate: "ಕೊಯ್ಲು ದಿನಾಂಕ",
    description: "ವಿವರಣೆ",
    uploadPhotos: "ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    uploadPrompt: "ಬೆಳೆ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    listCropForSale: "ಮಾರಾಟಕ್ಕಾಗಿ ಬೆಳೆ ಪಟ್ಟಿ",

    // Community Page
    communityTitle: "ರೈತ ಸಮುದಾಯ",
    communityDescription: "ಸಹ ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕ, ಹಂಚಿಕೆ ಮತ್ತು ಕಲಿಯಿರಿ",
    communityPosts: "ಸಮುದಾಯ ಪೋಸ್ಟ್‌ಗಳು",
    newPost: "ಹೊಸ ಪೋಸ್ಟ್",
    share: "ಹಂಚಿಕೊಳ್ಳಿ",
    expertQA: "ತಜ್ಞರ ಪ್ರಶ್ನೋತ್ತರ",
    askQuestion: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
    popularTopics: "ಜನಪ್ರಿಯ ವಿಷಯಗಳು",
    posts: "ಪೋಸ್ಟ್‌ಗಳು",

    // Learning Hub Page
    learningHubTitle: "ಕಲಿಕಾ ಕೇಂದ್ರ",
    learningHubDescription: "ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಆಧುನಿಕ ಕೃಷಿ ತಂತ್ರಗಳಲ್ಲಿ ಪಾರಂಗತರಾಗಿ",
    watchPreview: "ಪೂರ್ವವೀಕ್ಷಣೆ ವೀಕ್ಷಿಸಿ",
    studentsEnrolled: "ವಿದ್ಯಾರ್ಥಿಗಳು ಸೇರಿಕೊಂಡಿದ್ದಾರೆ",
    startLearning: "ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ",
    aiAssistant: "AI ಕೃಷಿ ಸಹಾಯಕ",
    aiAssistantDescription: "ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ತ್ವರಿತ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ",
    askAnything: "ಕೃಷಿಯ ಬಗ್ಗೆ ನನಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ...",
    ask: "ಕೇಳಿ",

    // Irrigation Page
    irrigationTitle: "ನೀರಾವರಿ ಸ್ಥಾಪನೆ ಪಡೆಯಿರಿ",
    irrigationDescription: "ಸ್ಥಾಪನೆ ಮತ್ತು ನಿರ್ವಹಣೆಗಾಗಿ ವಿಶ್ವಾಸಾರ್ಹ ಸ್ಥಳೀಯ ನೀರಾವರಿ ಸೇವಾ ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.",
    whySmartIrrigation: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಏಕೆ?",
    irrigationBenefitText: "ಸಾಂಪ್ರದಾಯಿಕ ನೀರಾವರಿ ವಿಧಾನಗಳು 50% ವರೆಗೆ ನೀರು ವ್ಯರ್ಥ ಮಾಡುತ್ತವೆ. ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ವ್ಯವಸ್ಥೆಗಳು ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ಸರಿಯಾದ ಪ್ರಮಾಣದ ನೀರನ್ನು ಒದಗಿಸಲು ಸಂವೇದಕಗಳು, ಹವಾಮಾನ ಡೇಟಾ ಮತ್ತು AI ಬಳಸುತ್ತವೆ.",
    keyBenefits: "ಮುಖ್ಯ ಪ್ರಯೋಜನಗಳು",
    benefit1: "40% ವರೆಗೆ ನೀರಿನ ಬಳಕೆ ಉಳಿಸಿ",
    benefit2: "ನೀರಾವರಿ ವೆಚ್ಚವನ್ನು 30% ಕಡಿಮೆಗೊಳಿಸಿ",
    benefit3: "ಬೆಳೆಯ ಇಳುವರಿಯನ್ನು 15-25% ಹೆಚ್ಚಿಸಿ",
    benefit4: "ಅಧಿಕ/ಕಡಿಮೆ ನೀರು ನೀಡುವುದನ್ನು ತಡೆಯಿರಿ",
    successStory: "ಯಶಸ್ಸಿನ ಕಥೆ",
    farmerStory: "\"ನನ್ನ 5 ಎಕರೆ ಗೋಧಿ ಹೊಲದಲ್ಲಿ ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಸ್ಥಾಪಿಸಿದ ನಂತರ, ನಾನು ನೀರಿನ ಬಳಕೆಯನ್ನು 35% ಕಡಿಮೆಗೊಳಿಸಿದೆ ಮತ್ತು ಇಳುವರಿಯನ್ನು 20% ಹೆಚ್ಚಿಸಿದೆ. ಈ ವ್ಯವಸ್ಥೆಯು 2 ಋತುಗಳಲ್ಲಿ ತನ್ನ ವೆಚ್ಚವನ್ನು ತಿರುಗಿಸಿಕೊಳ್ಳುತ್ತದೆ!\"",
    waterSaved: "ನೀರು ಉಳಿಸಲಾಗಿದೆ",
    yieldIncrease: "ಇಳುವರಿ ಹೆಚ್ಚಳ",
    annualSavings: "ವಾರ್ಷಿಕ ಉಳಿತಾಯ",

    // Insurance Page
    insuranceTitle: "ಬೆಳೆ ವಿಮೆ",
    insuranceDescription: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಕೃಷಿ ಹೂಡಿಕೆಯನ್ನು ಭದ್ರಗೊಳಿಸಿ",
    whatIsCropInsurance: "ಬೆಳೆ ವಿಮೆ ಏನು?",
    insuranceBenefitText: "ಬೆಳೆ ವಿಮೆಯು ನೈಸರ್ಗಿಕ ವಿಪತ್ತುಗಳು, ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು, ಕೀಟಗಳು ಮತ್ತು ರೋಗಗಳಿಂದಾಗುವ ಆರ್ಥಿಕ ನಷ್ಟದಿಂದ ರೈತರನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",
    coverageIncludes: "ಕವರೇಜ್‌ನಲ್ಲಿ ಒಳಗೊಂಡಿದೆ",
    coverage1: "ಬರ ಮತ್ತು ಪ್ರವಾಹ ಹಾನಿ",
    coverage2: "ಆಲಿಕಲ್ಲು ಮತ್ತು ಗಾಳಿ ಬಿರುಗಾಳಿ",
    coverage3: "ಕೀಟ ಮತ್ತು ರೋಗ ಪ್ರಕೋಪ",
    coverage4: "ಬೆಂಕಿ ಮತ್ತು ಮಿಂಚು ಬಡಿತ",
    govtSchemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",

    // Crop Monitoring Page
    cropMonitoringTitle: "ಫಾರ್ಮ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ",
    cropMonitoringDescription: "IoT ಸೆನ್ಸರ್‌ಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಸುಧಾರಿತ ಫಾರ್ಮ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ",
    liveMonitoringData: "ಫಾರ್ಮ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ ಡೇಟಾ",
    soilMoisture: "ಮಣ್ಣಿನ ತೇವಾಂಶ",
    soilPH: "ಮಣ್ಣಿನ pH",
    temperature: "ತಾಪಮಾನ",
    ndviIndex: "NDVI ಸೂಚ್ಯಂಕ",

    // Weather Forecast Page
    weatherForecastTitle: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    weatherForecastDescription: "ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ನಿಖರವಾದ ಹವಾಮಾನ ಭವಿಷ್ಯವಾಣಿಗಳೊಂದಿಗೆ ಮುಂದೆ ಇರಿ",
    sevenDayForecast: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಆಧರಿಸಿದ 7-ದಿನದ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",

    // Disease Detection Page
    diseaseDetectionTitle: "ರೋಗ ಪತ್ತೆ",
    diseaseDetectionDescription: "AI ಚಾಲಿತ ಬೆಳೆ ರೋಗ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ತಡೆಗಟ್ಟುವಿಕೆ",
    uploadForAnalysis: "ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    dropImagePrompt: "ನಿಮ್ಮ ಬೆಳೆ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಬಿಡಿ ಅಥವಾ ಬ್ರೌಸ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    uploadImage: "ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    commonCropDiseases: "ಸಾಮಾನ್ಯ ಬೆಳೆ ರೋಗಗಳು",

    // Yield Prediction Page
    yieldPredictionTitle: "ಇಳುವರಿ ಭವಿಷ್ಯವಾಣಿ",
    yieldPredictionDescription: "ಉತ್ತಮ ಯೋಜನೆ ಮತ್ತು ಮಾರಾಟಕ್ಕಾಗಿ AI ಚಾಲಿತ ಇಳುವರಿ ಮುನ್ಸೂಚನೆ",
    currentSeasonPrediction: "ಪ್ರಸ್ತುತ ಋತು ಭವಿಷ್ಯವಾಣಿ",
    predictedYield: "ಅಂದಾಜು ಗೋಧಿ ಇಳುವರಿ",
    yieldAboveLast: "ಕಳೆದ ಋತುಕ್ಕಿಂತ 15% ಹೆಚ್ಚು",
    benefits: "ಪ್ರಯೋಜನಗಳು",
    betterPlanning: "ಉತ್ತಮ ಯೋಜನೆ",
    betterPlanningDesc: "ಕೊಯ್ಲು ಮತ್ತು ಶೇಖರಣೆಯ ಮುಂಚಿತ ಯೋಜನೆ",
    maximizeRevenue: "ಆದಾಯ ಹೆಚ್ಚಿಸಿ",
    maximizeRevenueDesc: "ಉತ್ತಮ ಬೆಲೆಗಳಿಗಾಗಿ ಮಾರುಕಟ್ಟೆ ಮಾರಾಟದ ಸಮಯ ನಿರ್ಧಾರಿಸಿ",
  },
} as const;




// --- Detect browser language on load ---
function getBrowserLanguage() {
  if (typeof navigator !== "undefined") {
    return (
      (navigator.languages && navigator.languages[0]) ||
      navigator.language || "en"
    ).split("-")[0];
  }
  return "en";
}

// --- Translation hook: returns t, lang, setLang, supportedLangs ---
type Lang = keyof typeof translations;

function useTranslation() {
  // Initialize language in a type-safe way
  const [lang, setLang] = useState<Lang>(() => {
    const fallback: Lang = "en";
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("farmtech-language");
      if (saved && (Object.keys(translations) as Lang[]).includes(saved as Lang)) {
        return saved as Lang;
      }
    }
    const browser = getBrowserLanguage();
    return ((Object.keys(translations) as Lang[]).includes(browser as Lang) ? (browser as Lang) : fallback);
  });

  const supportedLangs = Object.keys(translations) as Lang[];
  const currentLang: Lang = supportedLangs.includes(lang) ? lang : "en";

  // Save language to localStorage whenever it changes
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-language", lang);
    }
  }, [lang]);

  return {
    t: translations[currentLang],
    lang,
    setLang,
    supportedLangs,
  };
}

export default function FarmingPlatformLanding() {
  // Initialize state with localStorage values
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const storedIsLoggedIn = localStorage.getItem("farmtech-isLoggedIn") === "true"
    if (storedIsLoggedIn) {
      setIsLoggedIn(true)
    }
  }, [])
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("farmtech-currentPage") || "dashboard";
    }
    return "dashboard";
  })
  const [email, setEmail] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("farmtech-email") || "";
    }
    return "";
  })
  const [password, setPassword] = useState("")
  const [name, setName] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("farmtech-name") || "";
    }
    return "";
  })
  const [isLoading, setIsLoading] = useState(false)

  type CommunityPost = {
    author: string;
    time: string;
    content: string;
    likes: number;
    comments: number;
    image: string | null; // Can be a URL string or null
  };

  // Initial posts data moved into a constant
  const initialPosts: CommunityPost[] = [
    {
      author: "Rajesh Kumar",
      time: "2 hours ago",
      content:
        "Just harvested my wheat crop! Yield was 20% higher than last year thanks to the new irrigation techniques I learned here. Thank you community!",
      likes: 24,
      comments: 8,
      image: "/community/post-1.png",
    },
    {
      author: "Priya Sharma",
      time: "5 hours ago",
      content:
        "Has anyone tried organic pest control methods for tomatoes? Looking for natural alternatives to chemical pesticides.",
      likes: 15,
      comments: 12,
      image: null,
    },
    {
      author: "Dr. Amit Verma (Expert)",
      time: "1 day ago",
      content:
        "Weather update: Heavy rains expected next week in North India. Farmers should prepare drainage systems and protect crops from waterlogging.",
      likes: 45,
      comments: 18,
      image: "/community/post-3.jpeg",
    },
  ];

  // State to manage all community posts
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(initialPosts);

  // State for the 'New Post' dialog
  const [isNewPostDialogOpen, setIsNewPostDialogOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [newPostImagePreview, setNewPostImagePreview] = useState<string | null>(null);



  const [postLang, setPostLang] = useState<Record<number, "en" | "hi" | "mr" | "kn">>({});

  // Helper to cycle per-post language: en → hi → mr → kn → en
  const cycleLang = (l: "en" | "hi" | "mr" | "kn"): "en" | "hi" | "mr" | "kn" => {
    if (l === "en") return "hi";
    if (l === "hi") return "mr";
    if (l === "mr") return "kn"; // Added this line for Kannada
    return "en"; // kn → en
  };

  // --- Hardcoded translations for current community posts (author + content) ---
  const postTranslations: Record<string, {
    hi: { author: string; content: string }
    mr: { author: string; content: string }
    kn: { author: string; content: string } // Added Kannada type
  }> = {
    "Rajesh Kumar": {
      hi: {
        author: "राजेश कुमार",
        content:
          "अभी-अभी मैंने अपनी गेहूँ की फसल की कटाई की! उपज पिछले साल की तुलना में 20% अधिक रही, यहाँ सीखी नई सिंचाई तकनीकों की बदौलत। धन्यवाद समुदाय!",
      },
      mr: {
        author: "राजेश कुमार",
        content:
          "आत्ताच मी माझ्या गव्हाची कापणी केली! इथे शिकलेल्या नवीन सिंचन तंत्रांमुळे या वर्षीची उत्पादकता गेल्या वर्षाच्या तुलनेत 20% जास्त झाली. समुदायाचे आभार!",
      },
      // --- ADDED KANNADA TRANSLATION ---
      kn: {
        author: "ರಾಜೇಶ್ ಕುಮಾರ್",
        content:
          "ಈಗ ತಾನೇ ನನ್ನ ಗೋಧಿ ಬೆಳೆಯನ್ನು ಕೊಯ್ಲು ಮಾಡಿದ್ದೇನೆ! ಇಲ್ಲಿ ಕಲಿತ ಹೊಸ ನೀರಾವರಿ ತಂತ್ರಗಳಿಂದಾಗಿ ಇಳುವರಿ ಕಳೆದ ವರ್ಷಕ್ಕಿಂತ 20% ಹೆಚ್ಚಾಗಿದೆ. ಸಮುದಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು!",
      },
      // ------------------------------------
    },
    "Priya Sharma": {
      hi: {
        author: "प्रिया शर्मा",
        content:
          "क्या किसी ने टमाटरों के लिए जैविक कीट नियंत्रण के तरीके आजमाए हैं? रासायनिक कीटनाशकों के प्राकृतिक विकल्पों की तलाश है।",
      },
      mr: {
        author: "प्रिया शर्मा",
        content:
          "टोमॅटोसाठी सेंद्रिय कीड नियंत्रणाच्या पद्धती कोणी वापरल्या आहेत का? रासायनिक कीटकनाशकांना नैसर्गिक पर्याय शोधत आहे.",
      },
      // --- ADDED KANNADA TRANSLATION ---
      kn: {
        author: "ಪ್ರಿಯಾ ಶರ್ಮಾ",
        content:
          "ಯಾರಾದರೂ ಟೊಮೆಟೊಗಳಿಗಾಗಿ ಸಾವಯವ ಕೀಟ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿದ್ದೀರಾ? ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕಗಳಿಗೆ ನೈಸರ್ಗಿಕ ಪರ್ಯಾಯಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇನೆ.",
      },
      // ------------------------------------
    },
    "Dr. Amit Verma (Expert)": {
      hi: {
        author: "डा. अमित वर्मा (विशेषज्ञ)",
        content:
          "मौसम अपडेट: अगले सप्ताह उत्तर भारत में भारी बारिश की संभावना। किसानों को जल निकासी प्रणाली तैयार रखनी चाहिए और फसलों को जलभराव से बचाना चाहिए।",
      },
      mr: {
        author: "डा. अमित वर्मा (तज्ज्ञ)",
        content:
          "हवामान अपडेट: पुढील आठवड्यात उत्तर भारतात मुसळधार पावसाची शक्यता. शेतकऱ्यांनी पाणी निचरा व्यवस्था तयार ठेवावी आणि पिकांना पाणथळीतून संरक्षण द्यावे.",
      },
      // --- ADDED KANNADA TRANSLATION ---
      kn: {
        author: "ಡಾ. ಅಮಿತ್ ವರ್ಮಾ (ತಜ್ಞ)",
        content:
          "ಹವಾಮಾನ ಮಾಹಿತಿ: ಮುಂದಿನ ವಾರ ಉತ್ತರ ಭಾರತದಲ್ಲಿ ಭಾರಿ ಮಳೆಯ ನಿರೀಕ್ಷೆಯಿದೆ. ರೈತರು ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಬೇಕು ಮತ್ತು ಬೆಳೆಗಳನ್ನು ನೀರಿನಿಂದ ರಕ್ಷಿಸಿಕೊಳ್ಳಬೇಕು.",
      },
      // ------------------------------------
    },
  }


  // --- Farm Health Monitoring state ---
  type HealthLog = {
    id: string
    timestamp: string // ISO string or datetime-local
    soilMoisture?: number
    soilPH?: number
    temperature?: number
    ndvi?: number
    soilType?: string
    notes?: string
  }

  const [healthLogs, setHealthLogs] = useState<HealthLog[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("farmtech-healthLogs");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  })
  const [entryDate, setEntryDate] = useState<string>(() => {
    const d = new Date()
    // datetime-local requires no seconds and no Z
    const pad = (n: number) => n.toString().padStart(2, "0")
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
  })
  const [entryMoisture, setEntryMoisture] = useState<string>("")
  const [entryPH, setEntryPH] = useState<string>("")
  const [entryTemp, setEntryTemp] = useState<string>("")
  const [entryNDVI, setEntryNDVI] = useState<string>("")
  const [entrySoilType, setEntrySoilType] = useState<string>("")
  const [entryNotes, setEntryNotes] = useState<string>("")

  const handleSaveHealthLog = () => {
    if (!entryDate) {
      toast.error("Please select a date")
      return
    }

    const newLog: HealthLog = {
      id: Date.now().toString(),
      timestamp: entryDate,
      soilMoisture: entryMoisture ? parseFloat(entryMoisture) : undefined,
      soilPH: entryPH ? parseFloat(entryPH) : undefined,
      temperature: entryTemp ? parseFloat(entryTemp) : undefined,
      ndvi: entryNDVI ? parseFloat(entryNDVI) : undefined,
      soilType: entrySoilType || undefined,
      notes: entryNotes
    }

    const updatedLogs = [newLog, ...healthLogs]
    setHealthLogs(updatedLogs)

    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-healthLogs", JSON.stringify(updatedLogs))
    }

    toast.success("Health log saved successfully")

    // Reset form
    setEntryMoisture("")
    setEntryPH("")
    setEntryTemp("")
    setEntryNDVI("")
    setEntrySoilType("")
    setEntryNotes("")
  }

  const handleSampleHealthData = () => {
    setEntryMoisture((Math.random() * 40 + 40).toFixed(1)) // 40-80%
    setEntryPH((Math.random() * 2 + 5.5).toFixed(1)) // 5.5-7.5
    setEntryTemp((Math.random() * 10 + 20).toFixed(1)) // 20-30C
    setEntryNDVI((Math.random() * 0.4 + 0.4).toFixed(2)) // 0.4-0.8
    const types = ['Loam', 'Black', 'Sandy', 'Clay', 'Silt']
    setEntrySoilType(types[Math.floor(Math.random() * types.length)])
    setEntryNotes("Sample measurement")
  }



  // --- Weather & location for Yield Prediction ---
  type WeatherData = {
    temperature?: number
    relative_humidity?: number
    precipitation?: number
    wind_speed?: number
    time?: string
  }

  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false)
  const [weatherError, setWeatherError] = useState<string | null>(null)

  const [currentTime, setCurrentTime] = useState<string>("")
  // Avoid hydration mismatch for time/date by rendering after mount
  const [mounted, setMounted] = useState(false)

  async function fetchWeather(lat?: number, lon?: number) {
    try {
      setWeatherError(null)
      setWeatherLoading(true)
      // Default to Pune if no location provided
      const latitude = lat || 18.5204
      const longitude = lon || 73.8567

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m`
      const res = await fetch(url)
      const data = await res.json()
      const cur = data?.current
      const w: WeatherData = {
        temperature: cur?.temperature_2m,
        relative_humidity: cur?.relative_humidity_2m,
        precipitation: cur?.precipitation,
        wind_speed: cur?.wind_speed_10m,
        time: cur?.time,
      }
      setWeather(w)
    } catch (e: any) {
      setWeatherError("Unable to fetch weather.")
    } finally {
      setWeatherLoading(false)
    }
  }

  // Fetch weather when entering the yield page
  React.useEffect(() => {
    if (isLoggedIn && currentPage === "yield-prediction") {
      // We'll let the main weather fetcher handle this to avoid duplicate calls, 
      // or we can keep it if we want to ensure freshness. 
      // For now, let's rely on the main location-based fetch.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, currentPage])

  // Update current time every second and fetch weather data when logged in
  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }))
    }

    updateTime()
    const timeInterval = setInterval(updateTime, 1000)

    // Fetch current weather when logged in
    if (isLoggedIn) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchWeather(position.coords.latitude, position.coords.longitude)
          },
          (error) => {
            console.error("Error getting location for header:", error)
            fetchWeather() // Fallback
          }
        )
      } else {
        fetchWeather() // Fallback
      }
    }

    return () => clearInterval(timeInterval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn])

  // Mark mounted on client to safely render client-only dynamic values
  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Compute averages from logs
  const avg = React.useMemo(() => {
    if (!healthLogs.length) return null
    const n = healthLogs.length
    const sum = (arr: (number | undefined)[]) => arr.filter((x): x is number => typeof x === "number").reduce((a, b) => a + b, 0)
    const cnt = (arr: (number | undefined)[]) => arr.filter((x): x is number => typeof x === "number").length
    const soilMoistureVals = healthLogs.map((l) => l.soilMoisture)
    const phVals = healthLogs.map((l) => l.soilPH)
    const tempVals = healthLogs.map((l) => l.temperature)
    const ndviVals = healthLogs.map((l) => l.ndvi)
    const soilTypeCounts = healthLogs.reduce<Record<string, number>>((acc, l) => {
      if (l.soilType) acc[l.soilType] = (acc[l.soilType] || 0) + 1
      return acc
    }, {})
    const dominantSoil = Object.entries(soilTypeCounts).sort((a, b) => b[1] - a[1])[0]?.[0]
    return {
      moisture: cnt(soilMoistureVals) ? sum(soilMoistureVals) / cnt(soilMoistureVals) : undefined,
      ph: cnt(phVals) ? sum(phVals) / cnt(phVals) : undefined,
      temp: cnt(tempVals) ? sum(tempVals) / cnt(tempVals) : undefined,
      ndvi: cnt(ndviVals) ? sum(ndviVals) / cnt(ndviVals) : undefined,
      soilType: dominantSoil,
      entries: n,
    }
  }, [healthLogs])




  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill in all fields")
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Login failed")
      }

      // Store token and user data
      localStorage.setItem("farmtech-token", data.token)
      localStorage.setItem("farmtech-isLoggedIn", "true")
      localStorage.setItem("farmtech-email", data.user.email)
      localStorage.setItem("farmtech-name", data.user.name)

      setIsLoggedIn(true)
      setIsLoginOpen(false)
      toast.success("Welcome back, " + data.user.name)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.error("Please fill in all fields")
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role: "farmer" }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Registration failed")
      }

      toast.success("Account created! Please sign in.")
      // Switch to login tab or just auto-login? For now, let's just notify.
      // Ideally we could auto-login, but let's keep it simple.
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    // Clear user data from localStorage
    if (typeof window !== "undefined") {
      localStorage.removeItem("farmtech-isLoggedIn");
      localStorage.removeItem("farmtech-email");
      localStorage.removeItem("farmtech-name");
      localStorage.removeItem("farmtech-currentPage");
      localStorage.removeItem("farmtech-communityPosts");
      localStorage.removeItem("farmtech-healthLogs");
      localStorage.removeItem("farmtech-yieldFormData");
      localStorage.removeItem("farmtech-postLang");
      localStorage.removeItem("farmtech-language");
    }
    setCurrentPage("dashboard")
  }

  const navigateToPage = (page: string) => {
    setCurrentPage(page)
  }

  const handleNewPostImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewPostImage(file);
      // Create a temporary local URL for the image to show a preview
      setNewPostImagePreview(URL.createObjectURL(file));
    }
  };

  const handleNewPostSubmit = () => {
    if (!newPostContent.trim()) {
      // You can add a toast notification here to alert the user
      alert("Post content cannot be empty.");
      return;
    }

    const newPost: CommunityPost = {
      author: name || "Current User", // Use the logged-in user's name
      time: "Just now",
      content: newPostContent,
      likes: 0,
      comments: 0,
      image: newPostImagePreview, // Use the temporary preview URL
    };

    // Add the new post to the beginning of the posts array
    setCommunityPosts(prevPosts => [newPost, ...prevPosts]);

    // Reset the form and close the dialog
    setIsNewPostDialogOpen(false);
    setNewPostContent("");
    setNewPostImage(null);
    setNewPostImagePreview(null);
  };
  const features = [
    {
      icon: <Sprout className="h-8 w-8 text-forest-green" />,
      titleKey: "Farm Health Monitoring",
      descriptionKey: "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.",
      page: "crop-analysis",
      backgroundImage: "/healthy-soybean-plant.png",
    },
    {
      icon: <Droplets className="h-8 w-8 text-sky-blue" />,
      titleKey: "Get Irrigation Setup",
      descriptionKey: "Connect with local irrigation service providers for setup and maintenance.",
      page: "irrigation",
      backgroundImage: "/field-sprayer-agricultural-equipment.png",
    },
    {
      icon: <CloudRain className="h-8 w-8 text-sky-blue" />,
      titleKey: "Weather Forecasting",
      descriptionKey: "Hyperlocal weather predictions to help you make informed farming decisions.",
      page: "weather",
      backgroundImage: "/sunrise-over-green-farmland-with-rolling-hills-and.png",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-soil-brown" />,
      titleKey: "Crop Recommendation",
      descriptionKey: "Accurate yield forecasting using machine learning and historical data analysis.",
      page: "yield-prediction",
      backgroundImage: "/golden-wheat-grains-harvest.png",
    },
    {
      icon: <Truck className="h-8 w-8 text-forest-green" />,
      titleKey: "Equipment Rental",
      descriptionKey: "Rent farming equipment from nearby farmers and track equipment location in real-time.",
      page: "equipment-rental",
      backgroundImage: "/john-deere-tractor-in-field.png",
    },
    {
      icon: <Camera className="h-8 w-8 text-forest-green" />,
      titleKey: "Disease Detection",
      descriptionKey: "AI-powered crop disease identification through photo analysis with treatment recommendations.",
      page: "disease-detection",
      backgroundImage: "/diseased-wheat-leaf.png",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-sky-blue" />,
      titleKey: "Learning Hub",
      descriptionKey: "Access farming tutorials, expert advice, and agricultural best practices.",
      page: "learning-hub",
      backgroundImage: "/farmer-learning-about-crop-diseases.png",
    },
    {
      icon: <Shield className="h-8 w-8 text-soil-brown" />,
      titleKey: "Insurance",
      descriptionKey: "Crop insurance management and claims processing with AI damage assessment.",
      page: "insurance",
      backgroundImage: "/organic-farming-methods.png",
    },
    {
      icon: <ShoppingCart className="h-8 w-8 text-forest-green" />,
      titleKey: "Marketplace",
      descriptionKey: "Buy and sell crops directly with other farmers and buyers at fair market prices.",
      page: "marketplace",
      backgroundImage: "/farmers-market.jpg",
    },
    {
      icon: <Users className="h-8 w-8 text-sky-blue" />,
      titleKey: "Community",
      descriptionKey: "Connect with fellow farmers, share experiences, and get expert advice.",
      page: "community",
      backgroundImage: "/farmer-comm.jpeg",
    },
  ];

  const featureTranslations = {
    en: { "Farm Health Monitoring": "Farm Health Monitoring", "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.": "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.", "Get Irrigation Setup": "Get Irrigation Setup", "Connect with local irrigation service providers for setup and maintenance.": "Connect with local irrigation service providers for setup and maintenance.", "Weather Forecasting": "Weather Forecasting", "Hyperlocal weather predictions to help you make informed farming decisions.": "Hyperlocal weather predictions to help you make informed farming decisions.", "Crop Recommendation": "Crop Recommendation", "Accurate yield forecasting using machine learning and historical data analysis.": "Accurate yield forecasting using machine learning and historical data analysis.", "Equipment Rental": "Equipment Rental", "Rent farming equipment from nearby farmers and track equipment location in real-time.": "Rent farming equipment from nearby farmers and track equipment location in real-time.", "Disease Detection": "Disease Detection", "AI-powered crop disease identification through photo analysis with treatment recommendations.": "AI-powered crop disease identification through photo analysis with treatment recommendations.", "Learning Hub": "Learning Hub", "Access farming tutorials, expert advice, and agricultural best practices.": "Access farming tutorials, expert advice, and agricultural best practices.", "Insurance": "Insurance", "Crop insurance management and claims processing with AI damage assessment.": "Crop insurance management and claims processing with AI damage assessment.", "Marketplace": "Marketplace", "Buy and sell crops directly with other farmers and buyers at fair market prices.": "Buy and sell crops directly with other farmers and buyers at fair market prices.", "Community": "Community", "Connect with fellow farmers, share experiences, and get expert advice.": "Connect with fellow farmers, share experiences, and get expert advice." },
    hi: { "Farm Health Monitoring": "फार्म स्वास्थ्य की निगरानी", "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.": "मिट्टी और फसलों के लिए एआई-संचालित अंतर्दृष्टि के साथ अपने खेत के स्वास्थ्य की वास्तविक समय में निगरानी।", "Get Irrigation Setup": "सिंचाई सेटअप", "Connect with local irrigation service providers for setup and maintenance.": "सेटअप और रखरखाव के लिए स्थानीय सिंचाई सेवा प्रदाताओं से जुड़ें।", "Weather Forecasting": "मौसम का विवरण", "Hyperlocal weather predictions to help you make informed farming decisions.": "आपको सूचित खेती के निर्णय लेने में मदद करने के लिए हाइपरलोकल मौसम की भविष्यवाणी।", "Crop Recommendation": "फसल की सिफारिश", "Accurate yield forecasting using machine learning and historical data analysis.": "मशीन लर्निंग और ऐतिहासिक डेटा विश्लेषण का उपयोग करके सटीक उपज का पूर्वानुमान।", "Equipment Rental": "उपकरण किराया", "Rent farming equipment from nearby farmers and track equipment location in real-time.": "आस-पास के किसानों से खेती के उपकरण किराए पर लें और वास्तविक समय में उपकरण के स्थान को ट्रैक करें।", "Disease Detection": "रोग का पता लगाना", "AI-powered crop disease identification through photo analysis with treatment recommendations.": "उपचार सिफारिशों के साथ फोटो विश्लेषण के माध्यम से एआई-संचालित फसल रोग की पहचान।", "Learning Hub": "सीखने का केंद्र", "Access farming tutorials, expert advice, and agricultural best practices.": "खेती ट्यूटोरियल, विशेषज्ञ सलाह, और कृषि सर्वोत्तम प्रथाओं तक पहुंचें।", "Insurance": "बीमा", "Crop insurance management and claims processing with AI damage assessment.": "एआई क्षति मूल्यांकन के साथ फसल बीमा प्रबंधन और दावा प्रसंस्करण।", "Marketplace": "बाजार", "Buy and sell crops directly with other farmers and buyers at fair market prices.": "अन्य किसानों और खरीदारों के साथ सीधे उचित बाजार मूल्य पर फसलें खरीदें और बेचें।", "Community": "समुदाय", "Connect with fellow farmers, share experiences, and get expert advice.": "साथी किसानों से जुड़ें, अनुभव साझा करें, और विशेषज्ञ सलाह प्राप्त करें।" },
    mr: { "Farm Health Monitoring": "फार्म आरोग्य निरीक्षण", "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.": "माती आणि पिकांसाठी एआय-चालित अंतर्दृष्टीसह आपल्या शेताच्या आरोग्याचे रिअल-टाइम निरीक्षण.", "Get Irrigation Setup": "सिंचन सेटअप", "Connect with local irrigation service providers for setup and maintenance.": "सेटअप आणि देखभालीसाठी स्थानिक सिंचन सेवा प्रदात्यांशी कनेक्ट व्हा.", "Weather Forecasting": "हवामान तपशील", "Hyperlocal weather predictions to help you make informed farming decisions.": "तुम्हाला माहितीपूर्ण शेती निर्णय घेण्यास मदत करण्यासाठी हायपरलोकल हवामान अंदाज.", "Crop Recommendation": "पीक शिफारस", "Accurate yield forecasting using machine learning and historical data analysis.": "मशीन लर्निंग आणि ऐतिहासिक डेटा विश्लेषणाचा वापर करून अचूक उत्पन्न अंदाज.", "Equipment Rental": "उपकरणे भाड्याने देणे", "Rent farming equipment from nearby farmers and track equipment location in real-time.": "जवळच्या शेतकऱ्यांकडून शेतीची उपकरणे भाड्याने घ्या आणि उपकरणांचे स्थान रिअल-टाइममध्ये ट्रॅक करा.", "Disease Detection": "रोग ओळख", "AI-powered crop disease identification through photo analysis with treatment recommendations.": "उपचार शिफारसींसह फोटो विश्लेषणाद्वारे एआय-चालित पीक रोग ओळख.", "Learning Hub": "शिक्षण केंद्र", "Access farming tutorials, expert advice, and agricultural best practices.": "शेती ट्यूटोरियल, तज्ञांचा सल्ला आणि कृषी सर्वोत्तम पद्धतींमध्ये प्रवेश करा.", "Insurance": "विमा", "Crop insurance management and claims processing with AI damage assessment.": "एआय नुकसान मूल्यांकनासह पीक विमा व्यवस्थापन आणि दावे प्रक्रिया.", "Marketplace": "बाजारपेठ", "Buy and sell crops directly with other farmers and buyers at fair market prices.": "इतर शेतकरी आणि खरेदीदारांसोबत थेट योग्य बाजारभावात पिके खरेदी आणि विक्री करा.", "Community": "समुदाय", "Connect with fellow farmers, share experiences, and get expert advice.": "सहकारी शेतकऱ्यांशी कनेक्ट व्हा, अनुभव शेअर करा आणि तज्ञांचा सल्ला घ्या." },
    kn: {
      "Farm Health Monitoring": "ಫಾರ್ಮ್ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ",
      "Real-time monitoring of your farm's health with AI-powered insights for soil and crops.": "ಮಣ್ಣು ಮತ್ತು ಬೆಳೆಗಳಿಗಾಗಿ AI ಚಾಲಿತ ಒಳನೋಟಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಫಾರ್ಮ್‌ನ ಆರೋಗ್ಯದ ನೈಜ-ಸಮಯದ ಮೇಲ್ವಿಚಾರಣೆ.",
      "Get Irrigation Setup": "ನೀರಾವರಿ ಸ್ಥಾಪನೆ ಪಡೆಯಿರಿ",
      "Connect with local irrigation service providers for setup and maintenance.": "ಸ್ಥಾಪನೆ ಮತ್ತು ನಿರ್ವಹಣೆಗಾಗಿ ಸ್ಥಳೀಯ ನೀರಾವರಿ ಸೇವಾ ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.",
      "Weather Forecasting": "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
      "Hyperlocal weather predictions to help you make informed farming decisions.": "ಮಾಹಿತಿಯುಕ್ತ ಕೃಷಿ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಹೈಪರ್‌ಲೋಕಲ್ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಗಳು.",
      "Crop Recommendation": "ಬೆಳೆ ಶಿಫಾರಸು",
      "Accurate yield forecasting using machine learning and historical data analysis.": "ಯಂತ್ರ ಕಲಿಕೆ ಮತ್ತು ಐತಿಹಾಸಿಕ ಡೇಟಾ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಬಳಸಿಕೊಂಡು ನಿಖರವಾದ ಇಳುವರಿ ಮುನ್ಸೂಚನೆ.",
      "Equipment Rental": "ಉಪಕರಣ ಬಾಡಿಗೆ",
      "Rent farming equipment from nearby farmers and track equipment location in real-time.": "ಹತ್ತಿರದ ರೈತರಿಂದ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ಬಾಡಿಗೆಗೆ ಪಡೆಯಿರಿ ಮತ್ತು ನೈಜ ಸಮಯದಲ್ಲಿ ಉಪಕರಣದ ಸ್ಥಳವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
      "Disease Detection": "ರೋಗ ಪತ್ತೆ",
      "AI-powered crop disease identification through photo analysis with treatment recommendations.": "ಚಿಕಿತ್ಸೆಯ ಶಿಫಾರಸುಗಳೊಂದಿಗೆ ಫೋಟೋ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ AI ಚಾಲಿತ ಬೆಳೆ ರೋಗ ಗುರುತಿಸುವಿಕೆ.",
      "Learning Hub": "ಕಲಿಕಾ ಕೇಂದ್ರ",
      "Access farming tutorials, expert advice, and agricultural best practices.": "ಕೃಷಿ ಟ್ಯುಟೋರಿಯಲ್‌ಗಳು, ತಜ್ಞರ ಸಲಹೆ ಮತ್ತು ಕೃಷಿ ಉತ್ತಮ ಅಭ್ಯಾಸಗಳನ್ನು ಪ್ರವೇಶಿಸಿ.",
      "Insurance": "ವಿಮೆ",
      "Crop insurance management and claims processing with AI damage assessment.": "AI ಹಾನಿ ಮೌಲ್ಯಮಾಪನದೊಂದಿಗೆ ಬೆಳೆ ವಿಮೆ ನಿರ್ವಹಣೆ ಮತ್ತು ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ.",
      "Marketplace": "ಮಾರುಕಟ್ಟೆ",
      "Buy and sell crops directly with other farmers and buyers at fair market prices.": "ಇತರ ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ನ್ಯಾಯಯುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಯಲ್ಲಿ ಬೆಳೆಗಳನ್ನು ಖರೀದಿಸಿ ಮತ್ತು ಮಾರಾಟ ಮಾಡಿ.",
      "Community": "ಸಮುದಾಯ",
      "Connect with fellow farmers, share experiences, and get expert advice.": "ಸಹ ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ, ಅನುಭವಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ ಮತ್ತು ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
  };

  const { t, lang, setLang, supportedLangs } = useTranslation();
  type FeatureKey = keyof typeof featureTranslations["en"]
  // Helper for feature translations
  const ft = (key: string) => featureTranslations[lang][key as FeatureKey]

  // useEffect hooks to persist data to localStorage
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-isLoggedIn", isLoggedIn.toString());
    }
  }, [isLoggedIn]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-currentPage", currentPage);
    }
  }, [currentPage]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-email", email);
    }
  }, [email]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-name", name);
    }
  }, [name]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-communityPosts", JSON.stringify(communityPosts));
    }
  }, [communityPosts]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-healthLogs", JSON.stringify(healthLogs));
    }
  }, [healthLogs]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-postLang", JSON.stringify(postLang));
    }
  }, [postLang]);

  const handleGetStarted = () => {
    setIsLoginOpen(true)
  }



  // --- Language Switcher UI ---
  const LanguageSwitcher = () => (
    <div className="flex items-center space-x-2">
      <button onClick={() => setLang('en')} className={`text-sm px-2 py-1 rounded ${lang === 'en' ? 'bg-forest-green text-white' : 'text-gray-700'}`}>EN</button>
      <button onClick={() => setLang('hi')} className={`text-sm px-2 py-1 rounded ${lang === 'hi' ? 'bg-forest-green text-white' : 'text-gray-700'}`}>HI</button>
      <button onClick={() => setLang('mr')} className={`text-sm px-2 py-1 rounded ${lang === 'mr' ? 'bg-forest-green text-white' : 'text-gray-700'}`}>MR</button>
      <button onClick={() => setLang('kn')} className={`text-sm px-2 py-1 rounded ${lang === 'kn' ? 'bg-forest-green text-white' : 'text-gray-700'}`}>KN</button>
    </div>
  );

  const renderDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-forest-green mb-2">{t.dashboardWelcome}</h1>
          <p className="text-xl text-gray-600">{t.dashboardDescription}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              // 1. Make the Card a vertical flex container
              className="group flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
              onClick={() => navigateToPage(feature.page)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:opacity-35 transition-opacity duration-300"
                style={{
                  backgroundImage: `url(${feature.backgroundImage || '/placeholder.svg'})`
                }}
              />
              {/* 2. Add a wrapper that is also a vertical flex container and can grow */}
              <div className="relative z-10 flex flex-grow flex-col">
                <CardHeader>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                  <CardTitle className="text-xl font-serif text-forest-green">{ft(feature.titleKey)}</CardTitle>
                </CardHeader>
                {/* 3. Make the CardContent area grow and be a flex container */}
                <CardContent className="flex flex-grow flex-col">
                  <CardDescription className="text-gray-600 leading-relaxed">{ft(feature.descriptionKey)}</CardDescription>
                  {/* 4. Use `mt-auto` to push the button to the bottom of the card */}
                  <Button className="mt-auto w-full bg-forest-green hover:bg-forest-green/90">{t.openFeature} {ft(feature.titleKey)}</Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )

  const renderEquipmentRental = () => (
    <EquipmentRental t={t} />
  )

  const renderMarketplace = () => (
    <Marketplace t={t} />
  )
  // --- Community Posts Render ---
  const renderCommunity = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-forest-green mb-2">{t.communityTitle}</h1>
          <p className="text-xl text-gray-600">{t.communityDescription}</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{t.communityPosts}</CardTitle>

                  {/* --- MODIFICATION START: New Post Dialog --- */}
                  <Dialog open={isNewPostDialogOpen} onOpenChange={setIsNewPostDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-forest-green hover:bg-forest-green/90">{t.newPost}</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Create a New Post</DialogTitle>
                        <DialogDescription>
                          Share your thoughts, questions, or updates with the community.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <Textarea
                          placeholder="What's on your mind, farmer?"
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          rows={5}
                          className="w-full"
                        />
                        <div>
                          <Label htmlFor="post-image" className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-forest-green">
                            <Camera className="h-4 w-4" />
                            Add a photo (optional)
                          </Label>
                          <Input id="post-image" type="file" accept="image/*" className="hidden" onChange={handleNewPostImageChange} />
                        </div>

                        {newPostImagePreview && (
                          <div className="relative mt-2">
                            <img src={newPostImagePreview} alt="Post preview" className="w-full h-auto max-h-60 object-cover rounded-lg" />
                            <Button
                              variant="destructive"
                              size="icon"
                              className="absolute top-2 right-2 h-7 w-7"
                              onClick={() => {
                                setNewPostImage(null);
                                setNewPostImagePreview(null);
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsNewPostDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleNewPostSubmit} className="bg-forest-green hover:bg-forest-green/90">{t.share}</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  {/* --- MODIFICATION END --- */}

                </div>
              </CardHeader>
              <CardContent className="space-y-6">

                {/* --- MODIFICATION START: Render posts from state --- */}
                {communityPosts.map((post, index) => {
                  const selected = postLang[index] || lang;
                  const translationsForAuthor = postTranslations[post.author];
                  const authorText =
                    selected === "en"
                      ? post.author
                      : translationsForAuthor?.[selected]?.author || post.author;
                  const contentText =
                    selected === "en"
                      ? post.content
                      : translationsForAuthor?.[selected]?.content || post.content;

                  return (
                    <div key={index} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-forest-green rounded-full flex items-center justify-center text-white font-semibold">
                            {authorText.charAt(0)}
                          </div>
                          <div className="ml-3">
                            <p className="font-semibold">{authorText}</p>
                            <p className="text-sm text-gray-500">{post.time}</p>
                          </div>
                        </div>
                        {translationsForAuthor && ( // Only show toggle for posts that have translations
                          <div>
                            <button
                              onClick={() => setPostLang((s) => ({ ...s, [index]: cycleLang(selected) }))}
                              className="text-xs px-2 py-1 rounded border bg-forest-green hover:bg-forest-green/90 text-white"
                              aria-label="Toggle translation language"
                              title="Toggle translation (EN → HI → MR → EN)"
                            >
                              {selected.toUpperCase()}
                            </button>
                          </div>
                        )}
                      </div>
                      <p className="mb-4 leading-relaxed whitespace-pre-wrap">{contentText}</p>
                      {post.image && (
                        <img
                          src={post.image}
                          alt="Post image"
                          className="w-full h-auto max-h-80 object-cover rounded-lg mb-4"
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            target.onerror = null;
                            target.style.display = 'none'; // Hide broken images
                          }}
                        />
                      )}
                      <div className="flex items-center space-x-6 text-gray-500">
                        <button className="flex items-center space-x-2 hover:text-forest-green">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 hover:text-forest-green">
                          <MessageCircle className="h-4 w-4" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center space-x-2 hover:text-forest-green">
                          <Share2 className="h-4 w-4" />
                          <span>{t.share}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
                {/* --- MODIFICATION END --- */}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t.expertQA}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="font-semibold text-sm">Dr. Sarah Johnson</p>
                    <p className="text-sm text-gray-600">Agricultural Scientist</p>
                    <p className="text-sm mt-2">Available for questions about soil health and crop rotation</p>
                    <Button size="sm" className="mt-2 w-full">
                      {t.askQuestion}
                    </Button>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-semibold text-sm">Prof. Michael Chen</p>
                    <p className="text-sm text-gray-600">Irrigation Specialist</p>
                    <p className="text-sm mt-2">Expert in water management and smart irrigation systems</p>
                    <Button size="sm" className="mt-2 w-full">
                      {t.askQuestion}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.popularTopics}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    { topic: "Organic Farming", posts: 4 },
                    { topic: "Pest Control", posts: 8 },
                    { topic: "Soil Health", posts: 5 },
                    { topic: "Weather Updates", posts: 1 },
                    { topic: "Equipment Tips", posts: 2 }
                  ].map(
                    (item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                        <span className="text-sm">{item.topic}</span>
                        <span className="text-xs text-gray-500">{item.posts} {t.posts}</span>
                      </div>
                    ),
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
  const renderLearningHub = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-forest-green mb-2">{t.learningHubTitle}</h1>
          <p className="text-xl text-gray-600">{t.learningHubDescription}</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: "Modern Irrigation Techniques",
              instructor: "Dr. Sarah Johnson",
              duration: "2h 30m",
              students: 1250,
              rating: 4.8,
              image: "/learning/modern_irrigation.jpg",
              url: "https://iisdt.in/product/certificate-in-drip-sprinkler-irrigation-technology/?add-to-cart=21768&srsltid=AfmBOooav-Ai9UuSZumfpzDF9ASYb2BKwOhbOEL2kGqyFJq12afO_-Tv",
              category: "Water Management",
            },
            {
              title: "Organic Pest Control Methods",
              instructor: "Prof. Michael Chen",
              duration: "1h 45m",
              students: 890,
              rating: 4.9,
              image: "/learning/pest_control.jpg",
              url: "https://farmonaut.com/blogs/organic-pest-control-7-proven-tips-for-healthier-crops",
              category: "Pest Management",
            },
            {
              title: "Soil Health & Nutrition",
              instructor: "Dr. Emily Rodriguez",
              duration: "3h 15m",
              students: 2100,
              rating: 4.7,
              image: "/learning/soil_health.jpg",
              url: "https://onlinecourses.nptel.ac.in/noc24_ag12/preview",
              category: "Soil Science",
            },
            {
              title: "Crop Rotation Strategies",
              instructor: "James Wilson",
              duration: "2h 10m",
              students: 1560,
              rating: 4.6,
              image: "/learning/crop_rotation.jpeg",
              url: "https://rodaleinstitute.org/why-organic/organic-farming-practices/crop-rotations/",
              category: "Crop Management",
            },
          ].map((course, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              role="link"
              tabIndex={0}
              onClick={() => window.open(course.url, '_blank', 'noopener,noreferrer')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  window.open(course.url, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <div className="relative">
                <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
                <div className="absolute top-2 left-2 bg-forest-green text-white px-2 py-1 rounded text-xs">
                  {course.category}
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{t.by} {course.instructor}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{course.duration}</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    {course.rating}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">{course.students} {t.studentsEnrolled}</p>
                <Button
                  type="button"
                  className="w-full bg-forest-green hover:bg-forest-green/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(course.url, '_blank', 'noopener,noreferrer')
                  }}
                >
                  {t.startLearning}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.aiAssistant}</CardTitle>
            <CardDescription>{t.aiAssistantDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Input
                placeholder={t.askAnything}
                className="flex-1"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAskAI()
                }}
              />
              <Select value={aiResponseLang} onValueChange={(v) => setAiResponseLang(v as any)}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Lang" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="hi">हिन्दी</SelectItem>
                  <SelectItem value="mr">मराठी</SelectItem>
                  <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAskAI} disabled={aiLoading} className="bg-forest-green hover:bg-forest-green/90">
                {aiLoading ? (
                  <>
                    <Mic className="h-4 w-4 mr-2 animate-pulse" />
                    Thinking...
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4 mr-2" />
                    {t.ask}
                  </>
                )}
              </Button>
            </div>

            {aiAnswer && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg prose prose-sm max-w-none">
                <p className="text-sm text-gray-600 mb-2">Answer:</p>
                <div className="text-gray-800">
                  <ReactMarkdown>{aiAnswer}</ReactMarkdown>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // --- AI Assistant (Gemini) state and handlers ---
  const [aiQuestion, setAiQuestion] = useState("")
  const [aiAnswer, setAiAnswer] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResponseLang, setAiResponseLang] = useState<"en" | "hi" | "mr" | "kn">(lang)

  const isFarmingRelated = (q: string) => {
    const s = q.toLowerCase()
    const keywords = [
      "farm", "farming", "agri", "agriculture", "crop", "soil", "irrigation", "pest", "fertilizer", "manure",
      "seed", "sowing", "harvest", "yield", "weather", "monsoon", "drought", "watering", "compost",
      "mulch", "livestock", "dairy", "greenhouse", "polyhouse", "orchard", "horticulture", "planting",
      "disease", "fungus", "insect", "weed", "spray", "tractor", "equipment"
    ]
    return keywords.some(k => s.includes(k))
  }

  const handleAskAI = async () => {
    const q = aiQuestion.trim()
    if (!q) return

    // Guardrail: only answer farming-related questions
    if (!isFarmingRelated(q)) {
      setAiAnswer("I can only answer farming and agriculture related questions. Please ask about crops, soil, irrigation, pests, weather, yield, etc.")
      return
    }

    try {
      setAiLoading(true)
      setAiAnswer(null)

      const system = `You are an expert Indian agriculture assistant. Answer briefly, in simple, practical steps.
        Only answer farming-related questions. If a query is not about farming, politely refuse.
        Prefer India-specific context when relevant (climate zones, monsoon, crops).`
      const langInstr: Record<"en" | "hi" | "mr" | "kn", string> = {
        en: "Respond in English.",
        hi: "Respond in Hindi (हिन्दी) using Devanagari script.",
        mr: "Respond in Marathi (मराठी) using Devanagari script.",
        kn: "Respond in Kannada (ಕನ್ನಡ) using Kannada script."
      }
      const userPrompt = `${system}\nResponse language: ${langInstr[aiResponseLang]}\n\nUser question: ${q}`

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response')
      }

      setAiAnswer(data.text)
    } catch (err: any) {
      setAiAnswer("There was an error getting an answer. Please try again.")
      console.error("Gemini error", err)
    } finally {
      setAiLoading(false)
    }
  }

  const renderIrrigation = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-forest-green mb-4">{t.irrigationTitle}</h1>
          <p className="text-xl text-gray-600">{t.irrigationDescription}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-forest-green flex items-center">
                <Droplets className="h-6 w-6 mr-2" />
                {t.whySmartIrrigation}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{t.irrigationBenefitText}</p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">{t.keyBenefits}</h4>
                <ul className="space-y-2 text-blue-700">
                  <li>{t.benefit1}</li>
                  <li>{t.benefit2}</li>
                  <li>{t.benefit3}</li>
                  <li>{t.benefit4}</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-forest-green">{t.successStory}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Farmer Raj Kumar - Punjab</h4>
                <p className="text-green-700 mb-4">{t.farmerStory}</p>
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div className="bg-white p-3 rounded">
                    <div className="text-2xl font-bold text-green-600">35%</div>
                    <div className="text-sm text-gray-600">{t.waterSaved}</div>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="text-2xl font-bold text-green-600">20%</div>
                    <div className="text-sm text-gray-600">{t.yieldIncrease}</div>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="text-2xl font-bold text-green-600">₹50k</div>
                    <div className="text-sm text-gray-600">{t.annualSavings}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button
            onClick={() => setCurrentPage("dashboard")}
            className="bg-forest-green hover:bg-forest-green/90"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToDashboard}
          </Button>
        </div>
      </div>
    </div>
  )

  const renderInsurance = () => (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-gray-800 mb-2">{t.insuranceTitle}</h1>
          <p className="text-lg text-gray-700 mb-4">{t.insuranceDescription}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gray-100 border border-gray-300">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800 flex items-center">
                <Shield className="h-5 w-5 mr-2 text-gray-600" />
                {t.whatIsCropInsurance}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-800 mb-4">{t.insuranceBenefitText}</p>
              <div className="p-4 rounded-lg border border-gray-200 bg-white">
                <h4 className="font-semibold text-gray-700 mb-2">{t.coverageIncludes}</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>{t.coverage1}</li>
                  <li>{t.coverage2}</li>
                  <li>{t.coverage3}</li>
                  <li>{t.coverage4}</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-100 border border-gray-300">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800">{t.govtSchemes}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">PM-Kisan Scheme</h4>
                  <p className="text-gray-700 text-sm mb-1">Direct income support of ₹6000 per year.</p>
                  <a href="https://pmkisan.gov.in/homenew.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Official Website</a> | <a href="https://pmkisan.gov.in/RegistrationFormupdated.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Registration</a>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Pradhan Mantri Fasal Bima Yojana (PMFBY)</h4>
                  <p className="text-gray-700 text-sm mb-1">Comprehensive crop insurance coverage.</p>
                  <a href="https://pmfby.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Official Website</a> | <a href="https://pmfby.gov.in/selfRegistration" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Self Registration</a>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Sub-Mission on Agricultural Mechanization (SMAM)</h4>
                  <p className="text-gray-700 text-sm mb-1">Up to 50% subsidy on farming equipment.</p>
                  <a href="https://www.myscheme.gov.in/schemes/smam" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Scheme Details</a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button
            onClick={() => setCurrentPage("dashboard")}
            className="bg-forest-green hover:bg-forest-green/90"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToDashboard}
          </Button>
        </div>
      </div>
    </div>
  )

  const renderCropMonitoring = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-forest-green mb-4">{t.cropMonitoringTitle}</h1>
          <p className="text-xl text-gray-600">{t.cropMonitoringDescription}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-forest-green">Add Measurement</CardTitle>
              <CardDescription>Log your field measurements to refine yield prediction</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="log-date">Date & Time</Label>
                  <Input id="log-date" type="datetime-local" value={entryDate} onChange={(e) => setEntryDate(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="soil-type">Soil Type</Label>
                  <Select value={entrySoilType} onValueChange={setEntrySoilType}>
                    <SelectTrigger id="soil-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Loam">Loam</SelectItem>
                      <SelectItem value="Black">Black</SelectItem>
                      <SelectItem value="Sandy">Sandy</SelectItem>
                      <SelectItem value="Clay">Clay</SelectItem>
                      <SelectItem value="Silt">Silt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="moisture">{t.soilMoisture} (%)</Label>
                  <Input id="moisture" type="number" step="0.1" value={entryMoisture} onChange={(e) => setEntryMoisture(e.target.value)} placeholder="e.g., 72" />
                </div>
                <div>
                  <Label htmlFor="ph">{t.soilPH}</Label>
                  <Input id="ph" type="number" step="0.1" value={entryPH} onChange={(e) => setEntryPH(e.target.value)} placeholder="e.g., 6.8" />
                </div>
                <div>
                  <Label htmlFor="temp">{t.temperature} (°C)</Label>
                  <Input id="temp" type="number" step="0.1" value={entryTemp} onChange={(e) => setEntryTemp(e.target.value)} placeholder="e.g., 28" />
                </div>
                <div>
                  <Label htmlFor="ndvi">{t.ndviIndex}</Label>
                  <Input id="ndvi" type="number" step="0.01" value={entryNDVI} onChange={(e) => setEntryNDVI(e.target.value)} placeholder="e.g., 0.78" />
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Input id="notes" value={entryNotes} onChange={(e) => setEntryNotes(e.target.value)} placeholder="Optional notes" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-forest-green hover:bg-forest-green/90" onClick={handleSaveHealthLog}>Save Entry</Button>
                <Button variant="outline" onClick={handleSampleHealthData}>Use Sample Data</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-forest-green">{t.liveMonitoringData}</CardTitle>
              <CardDescription>Recent field measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>{t.soilMoisture} (%)</TableHead>
                      <TableHead>{t.soilPH}</TableHead>
                      <TableHead>{t.temperature} (°C)</TableHead>
                      <TableHead>{t.ndviIndex}</TableHead>
                      <TableHead>Soil Type</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {healthLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-gray-500">No measurements yet</TableCell>
                      </TableRow>
                    ) : (
                      healthLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                          <TableCell>{log.soilMoisture ?? "-"}</TableCell>
                          <TableCell>{log.soilPH ?? "-"}</TableCell>
                          <TableCell>{log.temperature ?? "-"}</TableCell>
                          <TableCell>{log.ndvi ?? "-"}</TableCell>
                          <TableCell>{log.soilType ?? "-"}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
              {avg && (
                <div className="mt-4 grid sm:grid-cols-5 gap-2 text-sm text-gray-700">
                  <div><span className="font-semibold">Avg:</span></div>
                  <div>{t.soilMoisture}: {avg.moisture?.toFixed(1) ?? "-"}%</div>
                  <div>{t.soilPH}: {avg.ph?.toFixed(1) ?? "-"}</div>
                  <div>{t.ndviIndex}: {avg.ndvi?.toFixed(2) ?? "-"}</div>
                  <div>Soil: {avg.soilType ?? "-"}</div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button
            onClick={() => setCurrentPage("dashboard")}
            className="bg-forest-green hover:bg-forest-green/90"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToDashboard}
          </Button>
        </div>
      </div>
    </div>
  )

  const renderWeatherForecast = () => (
    <WeatherForecast t={t} />
  )

  const renderDiseaseDetection = () => (
    <DiseaseDetection t={t} language={lang} />
  )

  // Form state for yield prediction
  const [yieldFormData, setYieldFormData] = React.useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("farmtech-yieldFormData");
      return saved ? JSON.parse(saved) : {
        N: '',
        P: '',
        K: '',
        temperature: '',
        humidity: '',
        ph: '',
        rainfall: '',
        fert_temperature: '',
        fert_humidity: '',
        moisture: '',
        soil_type: '',
        crop_type: '',
        nitrogen: '',
        potassium: '',
        phosphorous: ''
      };
    }
    return {
      N: '',
      P: '',
      K: '',
      temperature: '',
      humidity: '',
      ph: '',
      rainfall: '',
      fert_temperature: '',
      fert_humidity: '',
      moisture: '',
      soil_type: '',
      crop_type: '',
      nitrogen: '',
      potassium: '',
      phosphorous: ''
    };
  })

  const [soilTypes, setSoilTypes] = React.useState<string[]>(['Black', 'Clayey', 'Loamy', 'Red', 'Sandy'])
  const [cropTypes, setCropTypes] = React.useState<string[]>(['Barley', 'Cotton', 'Ground Nuts', 'Maize', 'Millets', 'Oil seeds', 'Paddy', 'Pulses', 'Sugarcane', 'Tobacco', 'Wheat'])

  // Load metadata for dropdowns from API (with graceful fallback)
  React.useEffect(() => {
    getFertilizerOptions()
      .then((meta) => {
        if (Array.isArray(meta.soil_types) && meta.soil_types.length) setSoilTypes(meta.soil_types)
        if (Array.isArray(meta.crop_types) && meta.crop_types.length) setCropTypes(meta.crop_types)
      })
      .catch(() => { })
  }, [])

  // Save yieldFormData to localStorage whenever it changes
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("farmtech-yieldFormData", JSON.stringify(yieldFormData));
    }
  }, [yieldFormData]);





  const renderLoggedInHeader = () => (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* Time on far left - render only after mount to avoid hydration mismatch */}
            <div className="hidden md:flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded text-xs font-medium text-gray-700 mr-4">
              <Calendar className="h-3 w-3" />
              {mounted ? (
                <span>{currentTime}</span>
              ) : (
                <span suppressHydrationWarning>{"--:--"}</span>
              )}
            </div>
            <Leaf className="h-8 w-8 text-forest-green" />
            <span className="text-2xl font-serif font-bold text-forest-green">{t.appName}</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => navigateToPage("dashboard")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${currentPage === "dashboard" ? "bg-forest-green text-white" : "text-gray-700 hover:text-forest-green"
                }`}
            >
              <Home className="h-4 w-4" />
              <span>{t.dashboard}</span>
            </button>
            <button
              onClick={() => navigateToPage("equipment-rental")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${currentPage === "equipment-rental"
                ? "bg-forest-green text-white"
                : "text-gray-700 hover:text-forest-green"
                }`}
            >
              <Truck className="h-4 w-4" />
              <span>{t.equipment}</span>
            </button>
            <button
              onClick={() => navigateToPage("marketplace")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${currentPage === "marketplace" ? "bg-forest-green text-white" : "text-gray-700 hover:text-forest-green"
                }`}
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{t.marketplace}</span>
            </button>
            <button
              onClick={() => navigateToPage("community")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${currentPage === "community" ? "bg-forest-green text-white" : "text-gray-700 hover:text-forest-green"
                }`}
            >
              <Users className="h-4 w-4" />
              <span>{t.community}</span>
            </button>
            <button
              onClick={() => navigateToPage("learning-hub")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${currentPage === "learning-hub" ? "bg-forest-green text-white" : "text-gray-700 hover:text-forest-green"
                }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>{t.learning}</span>
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <ModeToggle />
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-forest-green text-forest-green hover:bg-forest-green hover:text-white bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {t.logout}
            </Button>
            {/* Weather on far right */}
            {weather && !weatherLoading && (
              <div className="hidden md:flex items-center space-x-1 bg-blue-50 px-2 py-1 rounded text-xs font-medium text-gray-700">
                {(() => {
                  const temp = weather.temperature || 0
                  if (temp > 30) return <Sun className="h-3 w-3 text-orange-500" />
                  if (temp > 20) return <CloudSun className="h-3 w-3 text-yellow-500" />
                  return <Cloud className="h-3 w-3 text-gray-500" />
                })()}
                <span>{weather.temperature}°C</span>
                <span className="text-gray-500">{weather.relative_humidity}%</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-white">
        {renderLoggedInHeader()}
        <VoiceControl
          commands={voiceCommands[lang]}
          onCommand={(action) => {
            if (action === "logout") {
              handleLogout();
            } else {
              navigateToPage(action);
            }
          }}
          language={lang}
        />

        {currentPage === "dashboard" && renderDashboard()}
        {currentPage === "equipment-rental" && renderEquipmentRental()}
        {currentPage === "marketplace" && renderMarketplace()}
        {currentPage === "community" && renderCommunity()}
        {currentPage === "learning-hub" && renderLearningHub()}
        {currentPage === "irrigation" && renderIrrigation()}
        {currentPage === "crop-analysis" && renderCropMonitoring()}
        {currentPage === "weather" && renderWeatherForecast()}
        {currentPage === "yield-prediction" && <YieldPrediction t={t} />}
        {currentPage === "disease-detection" && renderDiseaseDetection()}
        {currentPage === "insurance" && renderInsurance()}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-forest-green" />
              <span className="text-2xl font-serif font-bold text-forest-green">{t.appName}</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-forest-green transition-colors">{t.navHome}</a>
              <a href="#features" className="text-gray-700 hover:text-forest-green transition-colors">{t.navFeatures}</a>
              <a href="#about" className="text-gray-700 hover:text-forest-green transition-colors">{t.navAbout}</a>
              <a href="#contact" className="text-gray-700 hover:text-forest-green transition-colors">{t.navContact}</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <LanguageSwitcher />
              <ModeToggle />
              <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-forest-green text-forest-green hover:bg-forest-green hover:text-white bg-transparent"
                  >
                    {t.login}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-serif">{t.dialogTitle}</DialogTitle>
                    <DialogDescription>{t.dialogDescription}</DialogDescription>
                  </DialogHeader>
                  <Tabs defaultValue="signup" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="signup">{t.signup}</TabsTrigger>
                      <TabsTrigger value="login">{t.login}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signup" className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t.fullName}</Label>
                        <Input
                          id="name"
                          placeholder="John Farmer"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">{t.email}</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="farmer@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">{t.password}</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <Button className="w-full bg-forest-green hover:bg-forest-green/90" onClick={handleRegister} disabled={isLoading}>
                        {isLoading ? "Creating Account..." : t.createAccount}
                      </Button>
                      <div className="text-center text-sm text-gray-500">{t.continueWith}</div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" onClick={() => toast.info("Google login coming soon!")}>
                          {t.google}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => toast.info("Facebook login coming soon!")}>
                          {t.facebook}
                        </Button>
                      </div>
                    </TabsContent>
                    <TabsContent value="login" className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">{t.email}</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="farmer@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">{t.password}</Label>
                        <Input
                          id="password"
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <Button className="w-full bg-forest-green hover:bg-forest-green/90" onClick={handleLogin} disabled={isLoading}>
                        {isLoading ? "Signing In..." : t.signIn}
                      </Button>
                      <div className="text-center text-sm text-gray-500">{t.continueWith}</div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" onClick={() => toast.info("Google login coming soon!")}>
                          {t.google}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => toast.info("Facebook login coming soon!")}>
                          {t.facebook}
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
              <Button className="bg-forest-green hover:bg-forest-green/90" onClick={handleGetStarted}>{t.signup}</Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-2">
              <a href="#home" className="block py-2 text-gray-700 hover:text-forest-green">
                {t.navHome}
              </a>
              <a href="#features" className="block py-2 text-gray-700 hover:text-forest-green">
                {t.navFeatures}
              </a>
              <a href="#about" className="block py-2 text-gray-700 hover:text-forest-green">
                {t.navAbout}
              </a>
              <a href="#contact" className="block py-2 text-gray-700 hover:text-forest-green">
                {t.navContact}
              </a>
              <Separator className="my-2" />
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full border-forest-green text-forest-green bg-transparent"
                  onClick={() => setIsLoginOpen(true)}
                >
                  {t.login}
                </Button>
                <Button
                  className="w-full bg-forest-green hover:bg-forest-green/90"
                  onClick={() => setIsLoginOpen(true)}
                >
                  {t.signup}
                </Button>
              </div>
              <div className="flex justify-center pt-4">
                <LanguageSwitcher />
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center parallax"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 80, 22, 0.4), rgba(45, 80, 22, 0.4)), url('/sunrise-over-green-farmland-with-rolling-hills-and.png')`,
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance">
            {t.tagline1} <br />
            {t.tagline2}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
            {t.heroDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-forest-green hover:bg-forest-green/90 text-lg px-8 py-4"
              onClick={handleGetStarted}
            >
              {t.getStarted} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-forest-green text-lg px-8 py-4 bg-transparent"
            >
              {t.watchDemo}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest-green mb-4">
              {t.featuresTitle}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
              {t.featuresDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.slice(0, 8).map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                  <CardTitle className="text-xl font-serif text-forest-green">{ft(feature.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">{ft(feature.descriptionKey)}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest-green mb-6">
                {t.aboutTitle}
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t.aboutDescription}
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-forest-green" />
                  <span className="text-gray-700">{t.aboutPoint1}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-forest-green" />
                  <span className="text-gray-700">{t.aboutPoint2}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-forest-green" />
                  <span className="text-gray-700">{t.aboutPoint3}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-forest-green" />
                  <span className="text-gray-700">{t.aboutPoint4}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-forest-green" />
                  <span className="text-gray-700">{t.aboutPoint5}</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/modern-farmer-using-tablet-in-green-field-with-dro.png"
                alt="Modern farming with technology"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-soft-gold p-6 rounded-lg shadow-lg">
                <div className="flex items-center space-x-4">
                  <Mic className="h-8 w-8 text-soil-brown" />
                  <div>
                    <div className="text-2xl font-bold text-soil-brown">Voice</div>
                    <div className="text-sm text-gray-600">{t.voiceControlled}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-forest-green text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.ctaTitle}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-pretty">
            {t.ctaDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-forest-green hover:bg-gray-100 text-lg px-8 py-4"
              onClick={handleGetStarted}
            >
              {t.startFreeTrial}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-forest-green text-lg px-8 py-4 bg-transparent"
            >
              {t.scheduleDemo}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-soft-gold" />
                <span className="text-2xl font-serif font-bold">{t.appName}</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {t.footerDescription}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">{t.footerProduct}</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.navFeatures}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.footerPricing}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.footerAPI}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.footerIntegrations}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">{t.footerCompany}</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.navAbout}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.footerBlog}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.footerCareers}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.navContact}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">{t.footerNewsletter}</h3>
              <p className="text-gray-400 mb-4">{t.newsletterDescription}</p>
              <div className="flex space-x-2">
                <Input placeholder={t.enterEmail} className="bg-gray-800 border-gray-700 text-white" />
                <Button className="bg-soft-gold text-gray-900 hover:bg-soft-gold/90">{t.subscribe}</Button>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-gray-700" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">{t.rightsReserved}</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.privacyPolicy}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.termsOfService}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.cookiePolicy}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
