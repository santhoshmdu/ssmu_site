import { motion } from "motion/react";
import { UserCheck, Calendar, Activity, MessageSquare } from "lucide-react";

export function TechDashboard() {
  return (
    <div className="py-20 md:py-32 bg-[#F7F9FB]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Care You Can Track.
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Stay connected with real-time updates, track your caregiver's visits, monitor health vitals, and receive instant family notifications—all through our innovative care platform.
            </p>

            <div className="space-y-4">
              {[
                { icon: UserCheck, text: "View your assigned caregiver's profile and credentials" },
                { icon: Calendar, text: "Track scheduled visits and care history" },
                { icon: Activity, text: "Monitor vital signs and health metrics" },
                { icon: MessageSquare, text: "Direct communication with care team" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-[#1E6FA9] rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Mock Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Dashboard Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-[#1E6FA9]/20">
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b">
                <h3 className="text-xl font-bold text-[#0F1C24]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Care Dashboard
                </h3>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>

              {/* Assigned Caregiver */}
              <div className="bg-gradient-to-r from-[#1E6FA9]/10 to-transparent rounded-xl p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Assigned Caregiver</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-full flex items-center justify-center text-white font-bold">
                    SN
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24]" style={{ fontFamily: 'Poppins, sans-serif' }}>Sr. Nurse Priya Kumar</p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>15+ years experience</p>
                  </div>
                </div>
              </div>

              {/* Visit Schedule */}
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Next Visit</p>
                <div className="bg-[#F7F9FB] rounded-lg p-3 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#1E6FA9]" />
                  <div>
                    <p className="font-semibold text-[#0F1C24]" style={{ fontFamily: 'Inter, sans-serif' }}>Today, 4:00 PM</p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Daily checkup & medication</p>
                  </div>
                </div>
              </div>

              {/* Health Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <p className="text-xs text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Blood Pressure</p>
                  <p className="text-lg font-bold text-green-700" style={{ fontFamily: 'Poppins, sans-serif' }}>120/80</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Heart Rate</p>
                  <p className="text-lg font-bold text-blue-700" style={{ fontFamily: 'Poppins, sans-serif' }}>72 bpm</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <p className="text-xs text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Temperature</p>
                  <p className="text-lg font-bold text-purple-700" style={{ fontFamily: 'Poppins, sans-serif' }}>98.6°F</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                  <p className="text-xs text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Oxygen</p>
                  <p className="text-lg font-bold text-orange-700" style={{ fontFamily: 'Poppins, sans-serif' }}>98%</p>
                </div>
              </div>

              {/* Family Updates */}
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MessageSquare className="w-4 h-4" />
                  <span style={{ fontFamily: 'Inter, sans-serif' }}>2 new updates from care team</span>
                </div>
              </div>
            </div>

            {/* Floating Accent */}
            <motion.div
              className="absolute -top-6 -right-6 w-32 h-32 bg-[#D33A2D] rounded-full opacity-10 blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
