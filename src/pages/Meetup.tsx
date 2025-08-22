import React, { useState } from 'react'
import { Calendar, MapPin, Users, Clock, Plus, Search, Filter, Heart, MessageCircle, Share2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import AuthModal from '../components/AuthModal'

const Meetup = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const { user } = useAuth()

  const upcomingMeetups = [
    {
      id: 1,
      title: 'Korean BBQ Night',
      description: 'Join us for an authentic Korean BBQ experience in Gangnam. Perfect opportunity to meet fellow Malaysian students and enjoy delicious food together.',
      date: '2024-02-15',
      time: '19:00',
      location: 'Gangnam BBQ House, Seoul',
      attendees: 24,
      maxAttendees: 30,
      host: 'Sarah Kim',
      university: 'Yonsei University',
      category: 'Social',
      image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=250&fit=crop',
      isJoined: false,
      price: 'Free'
    },
    {
      id: 2,
      title: 'Study Group - Korean Language',
      description: 'Weekly Korean language practice session with native speakers. All levels welcome! Bring your textbooks and lets learn together.',
      date: '2024-02-18',
      time: '14:00',
      location: 'Hongdae Study Cafe',
      attendees: 12,
      maxAttendees: 15,
      host: 'Ahmad Rahman',
      university: 'Korea University',
      category: 'Academic',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop',
      isJoined: true,
      price: '₩5,000'
    },
    {
      id: 3,
      title: 'Hiking at Namsan Tower',
      description: 'Morning hike to Namsan Tower followed by brunch. Great way to stay active and enjoy Seoul\'s beautiful scenery with friends.',
      date: '2024-02-20',
      time: '08:00',
      location: 'Namsan Park Entrance',
      attendees: 18,
      maxAttendees: 25,
      host: 'Lisa Wong',
      university: 'Seoul National University',
      category: 'Outdoor',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      isJoined: false,
      price: 'Free'
    },
    {
      id: 4,
      title: 'Career Workshop: Tech Industry',
      description: 'Professional development workshop focusing on tech career opportunities in Korea. Industry experts will share insights and networking tips.',
      date: '2024-02-22',
      time: '15:00',
      location: 'COEX Convention Center',
      attendees: 45,
      maxAttendees: 50,
      host: 'David Tan',
      university: 'KAIST',
      category: 'Professional',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
      isJoined: true,
      price: '₩10,000'
    },
    {
      id: 5,
      title: 'Malaysian Food Cooking Class',
      description: 'Learn to cook authentic Malaysian dishes in Korea! We\'ll prepare rendang, nasi lemak, and more. All ingredients provided.',
      date: '2024-02-25',
      time: '16:00',
      location: 'Community Kitchen, Itaewon',
      attendees: 8,
      maxAttendees: 12,
      host: 'Priya Devi',
      university: 'Hanyang University',
      category: 'Cultural',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop',
      isJoined: false,
      price: '₩25,000'
    },
    {
      id: 6,
      title: 'Gaming Tournament - Mobile Legends',
      description: 'Competitive Mobile Legends tournament with prizes! Form teams with your university friends and compete for glory.',
      date: '2024-02-28',
      time: '13:00',
      location: 'PC Bang, Hongdae',
      attendees: 32,
      maxAttendees: 40,
      host: 'Kevin Lim',
      university: 'Sogang University',
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop',
      isJoined: false,
      price: '₩15,000'
    }
  ]

  const categories = [
    { value: 'all', label: 'All Events', count: upcomingMeetups.length },
    { value: 'Social', label: 'Social', count: upcomingMeetups.filter(m => m.category === 'Social').length },
    { value: 'Academic', label: 'Academic', count: upcomingMeetups.filter(m => m.category === 'Academic').length },
    { value: 'Professional', label: 'Professional', count: upcomingMeetups.filter(m => m.category === 'Professional').length },
    { value: 'Cultural', label: 'Cultural', count: upcomingMeetups.filter(m => m.category === 'Cultural').length },
    { value: 'Outdoor', label: 'Outdoor', count: upcomingMeetups.filter(m => m.category === 'Outdoor').length },
    { value: 'Gaming', label: 'Gaming', count: upcomingMeetups.filter(m => m.category === 'Gaming').length }
  ]

  const handleHostGathering = () => {
    if (!user) {
      setShowAuthModal(true)
    } else {
      // Handle hosting logic here
      console.log('Host gathering clicked - user is logged in')
    }
  }

  const filteredMeetups = upcomingMeetups.filter(meetup => {
    const matchesSearch = meetup.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meetup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meetup.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || meetup.category === selectedFilter
    return matchesSearch && matchesFilter
  })

  const getCategoryColor = (category: string) => {
    const colors = {
      'Social': 'bg-pink-100 text-pink-800',
      'Academic': 'bg-blue-100 text-blue-800',
      'Professional': 'bg-green-100 text-green-800',
      'Cultural': 'bg-purple-100 text-purple-800',
      'Outdoor': 'bg-orange-100 text-orange-800',
      'Gaming': 'bg-red-100 text-red-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-ppmk-light pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-ppmk-dark mb-4">
            PPMK Meetups
          </h1>
          <p className="text-lg text-ppmk-dark/70 max-w-2xl mx-auto mb-8">
            Connect with fellow Malaysian students in Korea. Join exciting gatherings, 
            make new friends, and create unforgettable memories together.
          </p>
          
          {/* Host Gathering Button */}
          <button
            onClick={handleHostGathering}
            className="inline-flex items-center space-x-3 bg-ppmk-dark hover:bg-ppmk-dark/90 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Plus className="w-6 h-6" />
            <span>Host Gathering</span>
          </button>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-ppmk-dark/10">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ppmk-dark/50 w-5 h-5" />
              <input
                type="text"
                placeholder="Search meetups, locations, or activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-ppmk-dark/20 focus:outline-none focus:ring-2 focus:ring-ppmk-dark/30 focus:border-ppmk-dark"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-ppmk-dark/50" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-ppmk-dark/20 focus:outline-none focus:ring-2 focus:ring-ppmk-dark/30 focus:border-ppmk-dark bg-white"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Meetups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMeetups.map((meetup) => (
            <div key={meetup.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-ppmk-dark/10 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <img 
                  src={meetup.image} 
                  alt={meetup.title}
                  className="w-full h-full object-cover"
                />
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(meetup.category)}`}>
                    {meetup.category}
                  </span>
                </div>
                {/* Price Badge */}
                <div className="absolute top-3 right-3">
                  <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {meetup.price}
                  </span>
                </div>
                {/* Joined Badge */}
                {meetup.isJoined && (
                  <div className="absolute bottom-3 right-3">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Joined ✓
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-ppmk-dark mb-2 text-xl leading-tight">
                  {meetup.title}
                </h3>
                <p className="text-ppmk-dark/70 text-sm mb-4 line-clamp-2">
                  {meetup.description}
                </p>

                {/* Host Info */}
                <div className="flex items-center space-x-2 mb-4 p-3 bg-ppmk-light rounded-lg">
                  <div className="w-8 h-8 bg-ppmk-dark rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {meetup.host.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ppmk-dark">{meetup.host}</p>
                    <p className="text-xs text-ppmk-dark/60">{meetup.university}</p>
                  </div>
                </div>

                {/* Event Details */}
                <div className="space-y-2 text-sm text-ppmk-dark/70 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(meetup.date).toLocaleDateString()} at {meetup.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{meetup.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{meetup.attendees}/{meetup.maxAttendees} attendees</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-ppmk-light rounded-full h-2 mb-4">
                  <div 
                    className="bg-ppmk-dark h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(meetup.attendees / meetup.maxAttendees) * 100}%` }}
                  ></div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-1 text-ppmk-dark/60 hover:text-ppmk-dark transition-colors">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">12</span>
                    </button>
                    <button className="flex items-center space-x-1 text-ppmk-dark/60 hover:text-ppmk-dark transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">5</span>
                    </button>
                    <button className="flex items-center space-x-1 text-ppmk-dark/60 hover:text-ppmk-dark transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button 
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                      meetup.isJoined 
                        ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                        : 'bg-ppmk-dark text-white hover:bg-ppmk-dark/90'
                    }`}
                  >
                    {meetup.isJoined ? 'Joined' : 'Join Event'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMeetups.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-ppmk-light rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-ppmk-dark/50" />
            </div>
            <h3 className="text-xl font-semibold text-ppmk-dark mb-2">No meetups found</h3>
            <p className="text-ppmk-dark/70 mb-6">
              Try adjusting your search terms or filters to find more events.
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedFilter('all')
              }}
              className="bg-ppmk-dark text-white px-6 py-3 rounded-lg hover:bg-ppmk-dark/90 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  )
}

export default Meetup
