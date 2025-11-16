'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiClock, FiUser, FiCheck, FiX, FiChevronRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Calendar } from '@/components/scheduler/Calendar';
import { TimeSlotGrid } from '@/components/scheduler/TimeSlotGrid';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

type View = 'overview' | 'booking' | 'confirmation';

interface Interview {
  id: string;
  candidateName: string;
  date: Date;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  avatar?: string;
}

export default function SchedulerPage() {
  const router = useRouter();
  const [view, setView] = useState<View>('overview');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [duration, setDuration] = useState<30 | 60>(30);
  const [filter, setFilter] = useState<'week' | 'month'>('month');

  // Mock interviews
  const [interviews] = useState<Interview[]>([
    {
      id: '1',
      candidateName: 'Bayu',
      date: new Date(2024, 2, 29),
      time: '10:00 AM',
      status: 'scheduled',
    },
    {
      id: '2',
      candidateName: 'Sarah',
      date: new Date(2024, 3, 2),
      time: '2:00 PM',
      status: 'scheduled',
    },
  ]);

  // Generate available time slots
  const generateTimeSlots = (): { time: string; available: boolean }[] => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute of [0, 30]) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const time12 = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        });
        slots.push({
          time: time12,
          available: Math.random() > 0.3, // Random availability for demo
        });
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Mock available dates
  const availableDates = [
    new Date(2024, 2, 25),
    new Date(2024, 2, 26),
    new Date(2024, 2, 27),
    new Date(2024, 2, 28),
    new Date(2024, 2, 29),
    new Date(2024, 3, 1),
    new Date(2024, 3, 2),
  ];

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setView('booking');
  };

  const handleBook = () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select a date and time');
      return;
    }
    toast.success('Interview booked successfully!');
    setTimeout(() => {
      setView('confirmation');
    }, 500);
  };

  const handleAISuggest = () => {
    toast.success('AI is finding the best slots for you...');
    // In real app, this would call an API
    setTimeout(() => {
      const suggestedDate = availableDates[0];
      setSelectedDate(suggestedDate);
      setView('booking');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-neutral-bg py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {view === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-neutral-text">Interview Scheduler</h1>
                <div className="flex gap-4">
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as 'week' | 'month')}
                    className="px-4 py-2 rounded-lg border border-neutral-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                  </select>
                  <Button onClick={handleAISuggest} variant="outline">
                    AI Suggest Best Slots
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="lg:col-span-2">
                  <Calendar
                    onDateSelect={handleDateSelect}
                    selectedDate={selectedDate}
                    availableSlots={availableDates}
                  />
                </div>

                {/* Upcoming Interviews Sidebar */}
                <div>
                  <Card>
                    <h2 className="text-xl font-bold text-neutral-text mb-4">Upcoming Interviews</h2>
                    <div className="space-y-4">
                      {interviews.map((interview) => (
                        <motion.div
                          key={interview.id}
                          whileHover={{ x: 4 }}
                          className="p-4 bg-neutral-bg rounded-lg border border-neutral-border"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 text-white flex items-center justify-center">
                                <FiUser className="text-white" />
                              </div>
                              <div>
                                <div className="font-semibold text-neutral-text">
                                  Interview with {interview.candidateName}
                                </div>
                                <div className="text-sm text-neutral-text">
                                  {format(interview.date, 'EEE, MMM d')} • {interview.time}
                                </div>
                              </div>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${
                              interview.status === 'scheduled' ? 'bg-primary' : interview.status === 'completed' ? 'bg-pink-500' : 'bg-warning'
                            }`}></div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'booking' && (
            <motion.div
              key="booking"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="max-w-3xl mx-auto">
                <button
                  onClick={() => setView('overview')}
                  className="flex items-center gap-2 text-neutral-text mb-6 hover:text-primary transition-colors"
                >
                  ← Back to Calendar
                </button>

                <Card>
                  <h2 className="text-2xl font-bold text-neutral-text mb-6">Book Interview</h2>

                  {selectedDate && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 text-neutral-text mb-4">
                        <FiCalendar className="text-primary" />
                        <span className="font-semibold">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium text-neutral-text mb-3">
                          Select Time Slot
                        </label>
                        <TimeSlotGrid
                          slots={timeSlots}
                          selectedSlot={selectedTime}
                          onSlotSelect={setSelectedTime}
                        />
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium text-neutral-text mb-3">
                          Duration
                        </label>
                        <div className="flex gap-3">
                          <button
                            onClick={() => setDuration(30)}
                            className={`px-6 py-3 rounded-lg border-2 transition-all ${
                              duration === 30
                                ? 'border-primary bg-primary text-white'
                                : 'border-neutral-border text-neutral-text hover:border-primary/50'
                            }`}
                          >
                            30 min
                          </button>
                          <button
                            onClick={() => setDuration(60)}
                            className={`px-6 py-3 rounded-lg border-2 transition-all ${
                              duration === 60
                                ? 'border-primary bg-primary text-white'
                                : 'border-neutral-border text-neutral-text hover:border-primary/50'
                            }`}
                          >
                            60 min
                          </button>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button variant="outline" onClick={() => setView('overview')} className="flex-1">
                          Cancel
                        </Button>
                        <Button onClick={handleBook} className="flex-1">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </motion.div>
          )}

          {view === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="max-w-2xl mx-auto">
                <Card className="text-center py-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <FiCheck className="text-4xl text-white" />
                  </motion.div>

                  <h2 className="text-3xl font-bold text-primary mb-4">Interview Scheduled!</h2>
                  <p className="text-neutral-text mb-8">Your interview has been successfully booked</p>

                  {selectedDate && selectedTime && (
                    <Card className="mb-6 text-left">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <FiCalendar className="text-primary" />
                          <div>
                            <div className="text-sm text-neutral-text">Date</div>
                            <div className="font-semibold text-neutral-text">
                              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <FiClock className="text-primary" />
                          <div>
                            <div className="text-sm text-neutral-text">Time</div>
                            <div className="font-semibold text-neutral-text">{selectedTime}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <FiClock className="text-primary" />
                          <div>
                            <div className="text-sm text-neutral-text">Duration</div>
                            <div className="font-semibold text-neutral-text">{duration} minutes</div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}

                  <div className="space-y-3">
                    <Button
                      onClick={() => toast.success('Added to calendar!')}
                      variant="outline"
                      className="w-full"
                    >
                      Add to Google Calendar
                    </Button>
                    <Button
                      onClick={() => {
                        setView('overview');
                        setSelectedDate(undefined);
                        setSelectedTime('');
                      }}
                      className="w-full"
                    >
                      Schedule Another Interview
                    </Button>
                    <Button
                      onClick={() => router.push('/dashboard')}
                      variant="ghost"
                      className="w-full"
                    >
                      Go to Dashboard
                    </Button>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

