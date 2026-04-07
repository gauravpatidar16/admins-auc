import { useState } from 'react';
import { Calendar, Clock, Video, CheckCircle, ArrowRight, Users } from 'lucide-react';
import { motion } from 'motion/react';

const coaches = [
  { id: 'john', name: 'Dr. John Mlinarcik', title: 'BSP Behavioral Coach', avatar: 'JM', specialty: 'Behavioral Psychology & Leadership', rating: 4.9, sessions: 1240 },
  { id: 'sarah', name: 'Dr. Sarah Chen', title: 'Executive Coach', avatar: 'SC', specialty: 'Communication & Team Dynamics', rating: 4.8, sessions: 890 },
];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];

const days = ['Mon Apr 7', 'Tue Apr 8', 'Wed Apr 9', 'Thu Apr 10', 'Fri Apr 11'];

export function SchedulingPage() {
  const [selectedCoach, setSelectedCoach] = useState(coaches[0].id);
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    if (selectedDay && selectedTime) {
      setBooked(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-slate-800 text-2xl mb-1">Schedule a Coaching Session</h1>
        <p className="text-slate-500 text-sm">Book a 1:1 session with a BSP-certified behavioral coach</p>
      </div>

      {booked ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-slate-800 text-xl mb-2">Session Booked!</h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            Your session with {coaches.find((c) => c.id === selectedCoach)?.name} is confirmed for {selectedDay} at {selectedTime}. Check your email for the video link.
          </p>
          <button
            onClick={() => setBooked(false)}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
          >
            Book Another Session
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            {/* Choose coach */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-slate-800 font-semibold mb-4">Choose Your Coach</h2>
              <div className="space-y-3">
                {coaches.map((coach) => (
                  <button
                    key={coach.id}
                    onClick={() => setSelectedCoach(coach.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      selectedCoach === coach.id
                        ? 'border-indigo-300 bg-indigo-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {coach.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 text-sm">{coach.name}</p>
                      <p className="text-slate-500 text-xs">{coach.title}</p>
                      <p className="text-indigo-600 text-xs mt-0.5">{coach.specialty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-800">★ {coach.rating}</p>
                      <p className="text-xs text-slate-400">{coach.sessions} sessions</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Choose date */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-slate-800 font-semibold mb-4">Select Date</h2>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {days.map((day) => (
                  <button
                    key={day}
                    onClick={() => { setSelectedDay(day); setSelectedTime(''); }}
                    className={`flex-shrink-0 px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                      selectedDay === day
                        ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div>{day.split(' ')[0]}</div>
                    <div className="font-semibold">{day.split(' ')[1]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Choose time */}
            {selectedDay && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
              >
                <h2 className="text-slate-800 font-semibold mb-4">Select Time (EST)</h2>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`px-3 py-2.5 rounded-xl border-2 text-xs font-medium transition-all ${
                        selectedTime === slot
                          ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-slate-800 font-semibold mb-4">Session Summary</h3>
              <div className="space-y-3">
                {[
                  { icon: Users, label: 'Coach', value: coaches.find((c) => c.id === selectedCoach)?.name || '—' },
                  { icon: Calendar, label: 'Date', value: selectedDay || 'Not selected' },
                  { icon: Clock, label: 'Time', value: selectedTime || 'Not selected' },
                  { icon: Video, label: 'Format', value: 'Video Call (60 min)' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-sm">
                    <item.icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400">{item.label}</p>
                      <p className="text-slate-700 font-medium text-xs">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleBook}
                disabled={!selectedDay || !selectedTime}
                className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md"
              >
                Confirm Booking <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
              <p className="text-indigo-800 text-sm font-medium mb-1">Free Cancellation</p>
              <p className="text-indigo-600 text-xs">Cancel or reschedule up to 24 hours before your session at no charge.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
